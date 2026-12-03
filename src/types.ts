import type {
  HassEntities,
  HassConfig,
  Auth,
  Connection,
  HassServices,
} from 'home-assistant-js-websocket';
import type { LovelaceCardConfig } from './lovelace';

export type { LovelaceCardConfig };

/** Subset of HA's `hass` object that cards rely on. Extend as needed; not a promised HA API. */
export interface HomeAssistant {
  auth: Auth;
  connection: Connection;
  states: HassEntities;
  services: HassServices;
  config: HassConfig;
  language: string;
  themes: { darkMode?: boolean } & Record<string, unknown>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: Record<string, unknown>,
  ): Promise<unknown>;
  callWS<T>(msg: { type: string } & Record<string, unknown>): Promise<T>;
  formatEntityState?(stateObj: unknown, state?: string): string;
  formatEntityName?(stateObj: unknown, ...args: unknown[]): string;
  localize(key: string, ...args: unknown[]): string;
}

export interface TrackingNumberCardConfig extends LovelaceCardConfig {
  entity: string;
  title?: string;
  show_summary?: boolean;
  show_carrier?: boolean;
  show_origin?: boolean;
  show_delivery_source?: boolean;
  show_order?: boolean;
  show_status?: boolean;
  show_estimated_delivery?: boolean;
  show_delivered?: boolean;
  show_dates?: boolean;
  show_email_date?: boolean;
  sort_by?: 'first_seen' | 'carrier' | 'tracking_number' | 'estimated_delivery';
  sort_direction?: 'asc' | 'desc';
  max_items?: number;
}

export interface Package {
  tracking_number: string;
  carrier: string;
  origin: string;
  link: string;
  first_seen: string;
  last_updated: string;
  retailer_code: string;
  carrier_code: string;
  status?: string;
  delivery_status?: string;
  estimated_delivery?: string;
  estimated_delivery_source?: string;
  delivered_date?: string;
  status_updated?: string;
  source?: string;
  order_number?: string;
  order_link?: string;
}

export interface EntityAttributes {
  packages: Package[];
  summary: {
    by_carrier: Record<string, number>;
    by_retailer: Record<string, number>;
  };
  count: number;
  last_update: string;
  icon: string;
  friendly_name: string;
}
