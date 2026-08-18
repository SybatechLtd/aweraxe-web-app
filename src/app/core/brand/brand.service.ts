/** Angular Imports */
import { Injectable } from '@angular/core';

/** Environment Configuration */
import { environment } from '../../../environments/environment';

/**
 * The AweraXe brand ramp is published as three CSS custom properties, and the
 * generated Angular Material tokens resolve through them (see
 * `src/theme/_material-palette.scss`). Writing these three properties therefore
 * rebrands every Material component — and all AweraXe console chrome — without
 * a rebuild, which is what makes per-tenant white-labelling cheap.
 */
export interface BrandRamp {
  /** Light hue: Material hover and selected states. */
  light?: string;
  /** Primary: actions, links, active navigation. */
  primary?: string;
  /** Dark hue: pressed states and the masthead. */
  dark?: string;
}

const PROPERTY = {
  light: '--brand-primary-100',
  primary: '--brand-primary-500',
  dark: '--brand-primary-700'
};

/** AweraXe defaults, matching designs/rebrand.pen board 2. */
const DEFAULTS: Required<BrandRamp> = {
  light: '#5b95da',
  primary: '#1557b0',
  dark: '#0e3b72'
};

@Injectable({ providedIn: 'root' })
export class BrandService {
  /**
   * Applies a brand ramp to the document. Any omitted step keeps its current
   * value, so a tenant may override only the primary hue.
   */
  applyBrand(ramp: BrandRamp): void {
    const root = document.documentElement;
    (Object.keys(PROPERTY) as (keyof BrandRamp)[]).forEach((step) => {
      const value = ramp[step];
      if (value) {
        root.style.setProperty(PROPERTY[step], value);
      }
    });
  }

  /** Restores the AweraXe ramp, discarding any tenant override. */
  resetBrand(): void {
    this.applyBrand(DEFAULTS);
  }

  /**
   * Reads an optional per-tenant ramp from the runtime environment
   * (assets/env.js), so deployments can rebrand without rebuilding.
   */
  applyEnvironmentBrand(): void {
    const ramp: BrandRamp = {
      light: environment.brandPrimaryLight,
      primary: environment.brandPrimary,
      dark: environment.brandPrimaryDark
    };
    if (ramp.light || ramp.primary || ramp.dark) {
      this.applyBrand(ramp);
    }
  }
}
