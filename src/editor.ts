import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, TrackingNumberCardConfig } from './types';

const ENTITY_SUFFIX = '_tracking_numbers';

interface FormSchemaItem {
  name: string;
  type?: string;
  title?: string;
  flatten?: boolean;
  expanded?: boolean;
  default?: unknown;
  selector?: Record<string, unknown>;
  schema?: readonly FormSchemaItem[];
}

const LABELS: Record<string, string> = {
  entity: 'Entity',
  title: 'Title (Optional)',
  show_summary: 'Show Summary',
  show_carrier: 'Show Carrier',
  show_order: 'Show Order',
  show_status: 'Show Status',
  show_estimated_delivery: 'Show Estimated Delivery',
  show_origin: 'Show Origin',
  show_delivery_source: 'Show Delivery Source',
  show_delivered: 'Show Delivered Date',
  show_dates: 'Show Last Updated',
  show_email_date: 'Show Email Date',
  sort_by: 'Sort By',
  sort_direction: 'Sort Direction',
  max_items: 'Maximum Items',
};

const HELPERS: Record<string, string> = {
  entity: 'Select a sensor entity that contains tracking number data',
  title: 'Custom title for the card. Leave empty to use entity friendly name',
  show_summary: 'Display summary statistics by carrier',
  show_carrier: 'Display carrier information for each package',
  show_order: 'Display the retailer order number and link when available',
  show_status: 'Display the delivery status chip',
  show_estimated_delivery: 'Display the estimated delivery date',
  show_origin: 'Display retailer or sender information when available',
  show_delivery_source: 'Tag estimated delivery dates as coming from an email or the carrier',
  show_delivered: 'Display the date a package was delivered',
  show_dates: 'Display when the live carrier status was last updated',
  show_email_date: 'Display the date of the first email about the package',
  sort_by: 'Choose how to sort the packages',
  sort_direction: 'Sort in ascending or descending order',
  max_items: 'Limit the number of packages displayed. Leave empty to show all',
};

const DISPLAY_TOGGLES = [
  'show_summary',
  'show_carrier',
  'show_order',
  'show_status',
  'show_estimated_delivery',
  'show_origin',
  'show_delivery_source',
  'show_delivered',
  'show_dates',
  'show_email_date',
] as const;

function buildSchema(entityIds: string[]): FormSchemaItem[] {
  return [
    {
      name: 'entity_section',
      type: 'expandable',
      title: 'Entity',
      flatten: true,
      expanded: true,
      schema: [
        { name: 'entity', selector: { entity: { include_entities: entityIds } } },
        { name: 'title', selector: { text: { placeholder: 'Tracking Numbers' } } },
      ],
    },
    {
      name: 'display_section',
      type: 'expandable',
      title: 'Display Options',
      flatten: true,
      expanded: true,
      // Every toggle defaults to on; `default` makes ha-form show an unset toggle as checked.
      schema: DISPLAY_TOGGLES.map((name) => ({ name, default: true, selector: { boolean: {} } })),
    },
    {
      name: 'sorting_section',
      type: 'expandable',
      title: 'Sorting',
      flatten: true,
      expanded: true,
      schema: [
        {
          name: 'sort_by',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'first_seen', label: 'First Seen' },
                { value: 'carrier', label: 'Carrier' },
                { value: 'tracking_number', label: 'Tracking Number' },
                { value: 'estimated_delivery', label: 'Estimated Delivery' },
              ],
            },
          },
        },
        {
          name: 'sort_direction',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'desc', label: 'Newest First' },
                { value: 'asc', label: 'Oldest First' },
              ],
            },
          },
        },
      ],
    },
    {
      name: 'advanced_section',
      type: 'expandable',
      title: 'Advanced',
      flatten: true,
      expanded: true,
      schema: [{ name: 'max_items', selector: { number: { min: 1, step: 1, mode: 'box' } } }],
    },
  ];
}

/**
 * Custom editor (not getConfigForm) because the entity list is computed from `hass`
 * (sensors ending in `_tracking_numbers`) and a warning is shown when none exist.
 */
@customElement('tracking-number-card-editor')
export class TrackingNumberCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: TrackingNumberCardConfig;

  static override styles = css`
    .no-entities {
      padding: 8px 12px;
      margin-bottom: 16px;
      background: var(--warning-color, #ffa726);
      color: var(--text-primary-color);
      border-radius: 4px;
      font-size: 13px;
    }
  `;

  public setConfig(config: TrackingNumberCardConfig): void {
    const normalizedConfig = { ...config };
    const sortByValue = normalizedConfig.sort_by as string | undefined;
    if (!sortByValue || sortByValue === 'last_updated') {
      normalizedConfig.sort_by = 'first_seen';
    }

    this._config = normalizedConfig;
  }

  protected override render() {
    if (!this.hass || !this._config) {
      return nothing;
    }

    const trackingEntities = this._getTrackingNumberEntities();
    // Keep the configured entity selectable even if it doesn't match the suffix.
    const entityIds =
      this._config.entity && !trackingEntities.includes(this._config.entity)
        ? [...trackingEntities, this._config.entity]
        : trackingEntities;
    return html`
      ${
        trackingEntities.length === 0
          ? html`<div class="no-entities">
              No sensor entities ending with "${ENTITY_SUFFIX}" found. Please ensure you have a
              tracking number integration configured.
            </div>`
          : nothing
      }
      <ha-form
        .hass=${this.hass}
        .data=${this._formData(this._config)}
        .schema=${buildSchema(entityIds)}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._formChanged}
      ></ha-form>
    `;
  }

  /** What the form shows: the config plus the display-only sort direction default. */
  private _formData(config: TrackingNumberCardConfig): Record<string, unknown> {
    return { ...config, sort_direction: config.sort_direction || 'desc' };
  }

  private _computeLabel = (schema: FormSchemaItem): string => LABELS[schema.name] ?? schema.name;

  private _computeHelper = (schema: FormSchemaItem): string => HELPERS[schema.name] ?? '';

  private _getTrackingNumberEntities(): string[] {
    if (!this.hass) {
      return [];
    }

    const states = this.hass.states;
    const friendlyName = (entityId: string): string =>
      (states[entityId].attributes.friendly_name as string | undefined) || entityId;

    return Object.keys(states)
      .filter((entityId) => entityId.startsWith('sensor.') && entityId.endsWith(ENTITY_SUFFIX))
      .sort((a, b) => friendlyName(a).localeCompare(friendlyName(b)));
  }

  private _formChanged(ev: CustomEvent<{ value: Record<string, unknown> }>): void {
    ev.stopPropagation();
    if (!this._config || !this.hass) {
      return;
    }

    const value = ev.detail.value;
    const shown = this._formData(this._config);
    const newConfig: TrackingNumberCardConfig = { ...this._config };
    let changed = false;

    for (const key of Object.keys(value)) {
      let next = value[key];
      if (next === shown[key]) {
        continue;
      }

      switch (key) {
        case 'entity':
          // Clearing the entity is ignored, as before.
          if (!next) continue;
          break;
        case 'sort_by':
          if (next === 'last_updated') next = 'first_seen';
          break;
        case 'max_items':
          next = next === undefined || next === '' ? undefined : parseInt(String(next), 10);
          break;
        case 'title':
          if (next === '') next = undefined;
          break;
      }

      if (next === this._config[key]) {
        continue;
      }
      if (next === undefined || (key !== 'entity' && next === '')) {
        if (!(key in newConfig)) continue;
        delete newConfig[key];
      } else {
        newConfig[key] = next;
      }
      changed = true;
    }

    if (!changed) {
      return;
    }

    this._config = newConfig;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: newConfig },
        bubbles: true,
        composed: true,
      }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tracking-number-card-editor': TrackingNumberCardEditor;
  }
}
