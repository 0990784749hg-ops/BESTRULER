export type CalibrationMethod =
  | 'auto-detect-device'
  | 'screen-diagonal'
  | 'credit-card';

export type DisplayUnit = 'mm' | 'cm' | 'in';

export interface CalibrationState {
  method: CalibrationMethod;
  pixelsPerMm: number;
  selectedUnit: DisplayUnit;
}

/**
 * Estimates physical display DPI/PPI.
 *
 * IMPORTANT:
 * Browsers generally do not expose the monitor's true physical DPI.
 * This value is therefore an estimate/fallback, not a guaranteed measurement.
 */
export function estimatePhysicalDpi(): number {
  const devicePixelRatio = window.devicePixelRatio || 1;

  // CSS pixels are conventionally based around 96 PPI.
  // devicePixelRatio is used only as an estimate/fallback.
  return 96 * devicePixelRatio;
}

export function isValidPixelsPerMm(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function calculatePixelsPerMm(
  method: CalibrationMethod,
  params: Record<string, number> = {}
): number {
  let pixelsPerMm: number;

  switch (method) {
    case 'auto-detect-device': {
      const estimatedPpi = estimatePhysicalDpi();
      pixelsPerMm = estimatedPpi / 25.4;
      break;
    }

    case 'screen-diagonal': {
      const { width, height, physicalDiagonalInches } = params;

      if (
        !Number.isFinite(width) ||
        !Number.isFinite(height) ||
        !Number.isFinite(physicalDiagonalInches) ||
        width <= 0 ||
        height <= 0 ||
        physicalDiagonalInches <= 0
      ) {
        throw new Error(
          'Width, height, and physical diagonal inches must be greater than 0.'
        );
      }

      const cssDiagonalPixels = Math.sqrt(
        width ** 2 + height ** 2
      );

      const pixelsPerInch =
        cssDiagonalPixels / physicalDiagonalInches;

      pixelsPerMm = pixelsPerInch / 25.4;
      break;
    }

    case 'credit-card': {
      const { measuredCssPixels, knownCardWidthMm } = params;

      if (
        !Number.isFinite(measuredCssPixels) ||
        !Number.isFinite(knownCardWidthMm) ||
        measuredCssPixels <= 0 ||
        knownCardWidthMm <= 0
      ) {
        throw new Error(
          'Measured CSS pixels and known card width in mm must be greater than 0.'
        );
      }

      pixelsPerMm = measuredCssPixels / knownCardWidthMm;
      break;
    }

    default:
      throw new Error(`Unsupported calibration method: ${method}`);
  }

  if (!isValidPixelsPerMm(pixelsPerMm)) {
    throw new Error('Calculated pixelsPerMm must be finite and greater than 0.');
  }

  return pixelsPerMm;
}

export function convertUnitToPixels(
  pixelsPerMm: number,
  unitValue: number,
  selectedUnit: DisplayUnit
): number {
  if (!isValidPixelsPerMm(pixelsPerMm)) {
    throw new Error('pixelsPerMm must be finite and greater than 0.');
  }

  if (!Number.isFinite(unitValue)) {
    throw new Error('unitValue must be a finite number.');
  }

  switch (selectedUnit) {
    case 'mm':
      return pixelsPerMm * unitValue;

    case 'cm':
      return pixelsPerMm * unitValue * 10;

    case 'in':
      return pixelsPerMm * unitValue * 25.4;

    default:
      throw new Error(`Unsupported display unit: ${selectedUnit}`);
  }
}

export function getDefaultCalibrationState(): CalibrationState {
  const estimatedPpi = estimatePhysicalDpi();

  return {
    method: 'auto-detect-device',
    pixelsPerMm: estimatedPpi / 25.4,
    selectedUnit: 'mm',
  };
}