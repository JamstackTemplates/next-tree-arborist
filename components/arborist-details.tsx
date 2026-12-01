import type { ReactNode } from 'react';
import { areas } from '../content/areas';
import { business, mapAddress } from '../content/business';
import { ForestParkTopoMap } from './art/scenes';
import { GoogleMap } from './google-map';

/** Town or city shown next to the header subtitle, or "" when omitted. */
export const headerLocality: string = "Portland";

/** Short location caption above the Contact page map, or "" when omitted. */
export const yardMapCaption: string = "Cathedral Park · St. Johns Bridge · Portland, OR";

/** Service area artwork for the demo site, or a Google Map when location or service area is customized. */
export const serviceAreaVisual: ReactNode = (
  <ForestParkTopoMap areaList={areas} />
);

export function YardLocationMap() {
  return mapAddress ? (
    <GoogleMap
      address={mapAddress}
      title={`Area around ${business.name}`}
      className="overflow-hidden rounded-ui border-2 border-bark bg-surface"
    />
  ) : null;
}
