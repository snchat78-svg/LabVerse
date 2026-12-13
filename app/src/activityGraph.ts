export const ACTIVITY_GRAPH_MIN_POINTS = 2;
export const ACTIVITY_GRAPH_MAX_POINTS = 20;

export type ActivityGraphRow = {
  id: number;
  x: string;
  deltaX: string;
  y: string;
  deltaY: string;
};

export type ActivityGraphAxisDraft = {
  label: string;
  unit: string;
  minimum: string;
  maximum: string;
  majorStep: string;
  minorDivisions: string;
};

export type ActivityGraphAxis = {
  label: string;
  unit: string;
  minimum: number;
  maximum: number;
  majorStep: number;
  minorDivisions: number;
  majorIntervals: number;
};

export type ActivityGraphPoint = {
  id: number;
  x: number;
  deltaX: number;
  y: number;
  deltaY: number;
};

export type ActivityGraphInput = {
  title: string;
  dataSource: string;
  xInstrument: string;
  xLeastCount: string;
  yInstrument: string;
  yLeastCount: string;
  xAxis: ActivityGraphAxisDraft;
  yAxis: ActivityGraphAxisDraft;
  rows: ActivityGraphRow[];
};

export type ActivityGraphValidation = {
  ok: boolean;
  errors: string[];
  warnings: string[];
  points: ActivityGraphPoint[];
  xAxis: ActivityGraphAxis | null;
  yAxis: ActivityGraphAxis | null;
  xSmallestDivision: number | null;
  ySmallestDivision: number | null;
};

function parseFinite(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseAxis(
  draft: ActivityGraphAxisDraft,
  axisName: string,
  errors: string[]
): ActivityGraphAxis | null {
  const label = draft.label.trim();
  const unit = draft.unit.trim();
  const minimum = parseFinite(draft.minimum);
  const maximum = parseFinite(draft.maximum);
  const majorStep = parseFinite(draft.majorStep);
  const minorDivisionsValue = parseFinite(draft.minorDivisions);

  if (!label || label.length > 64) errors.push(axisName + " axis needs a quantity label (maximum 64 characters).");
  if (!unit || unit.length > 24) errors.push(axisName + " axis needs a unit (maximum 24 characters).");
  if (minimum === null || maximum === null || minimum >= maximum) {
    errors.push(axisName + " axis minimum and maximum must be finite, with minimum smaller than maximum.");
  }
  if (majorStep === null || majorStep <= 0) errors.push(axisName + " major grid step must be positive.");
  if (minorDivisionsValue === null || !Number.isInteger(minorDivisionsValue) ||
      minorDivisionsValue < 2 || minorDivisionsValue > 10) {
    errors.push(axisName + " minor divisions per major square must be a whole number from 2 to 10.");
  }
  if (minimum === null || maximum === null || majorStep === null ||
      minorDivisionsValue === null || !Number.isInteger(minorDivisionsValue) ||
      minorDivisionsValue < 2 || minorDivisionsValue > 10 || majorStep <= 0 || minimum >= maximum) {
    return null;
  }

  const rawIntervals = (maximum - minimum) / majorStep;
  const majorIntervals = Math.round(rawIntervals);
  if (!Number.isFinite(rawIntervals) || Math.abs(rawIntervals - majorIntervals) > 1e-8 ||
      majorIntervals < 2 || majorIntervals > 10) {
    errors.push(axisName + " range must contain 2–10 complete major grid intervals.");
    return null;
  }

  return {label, unit, minimum, maximum, majorStep, minorDivisions: minorDivisionsValue, majorIntervals};
}

export function validateActivityGraph(input: ActivityGraphInput): ActivityGraphValidation {
  const errors: string[] = [];
  const warnings: string[] = [];
  const title = input.title.trim();
  const dataSource = input.dataSource.trim();
  const xInstrument = input.xInstrument.trim();
  const yInstrument = input.yInstrument.trim();
  const xLeastCount = parseFinite(input.xLeastCount);
  const yLeastCount = parseFinite(input.yLeastCount);

  if (!title || title.length > 100) errors.push("Enter a graph title (maximum 100 characters).");
  if (!dataSource || dataSource.length > 180) errors.push("Record where this data set came from (maximum 180 characters).");
  if (!xInstrument || xInstrument.length > 100) errors.push("Enter the instrument used for the x-axis quantity.");
  if (!yInstrument || yInstrument.length > 100) errors.push("Enter the instrument used for the y-axis quantity.");
  if (xLeastCount === null || xLeastCount <= 0) errors.push("The x-axis instrument least count must be positive.");
  if (yLeastCount === null || yLeastCount <= 0) errors.push("The y-axis instrument least count must be positive.");

  if (input.rows.length < ACTIVITY_GRAPH_MIN_POINTS) {
    errors.push("Enter at least two measured data pairs.");
  }
  if (input.rows.length > ACTIVITY_GRAPH_MAX_POINTS) {
    errors.push("A graph can contain at most 20 data pairs.");
  }

  const xAxis = parseAxis(input.xAxis, "x", errors);
  const yAxis = parseAxis(input.yAxis, "y", errors);
  const points: ActivityGraphPoint[] = [];

  for (const [index, row] of input.rows.entries()) {
    const x = parseFinite(row.x);
    const deltaX = parseFinite(row.deltaX);
    const y = parseFinite(row.y);
    const deltaY = parseFinite(row.deltaY);
    const number = index + 1;

    if (x === null || y === null) {
      errors.push("Reading " + number + " needs finite x and y values.");
      continue;
    }
    if (deltaX === null || deltaX <= 0 || deltaY === null || deltaY <= 0) {
      errors.push("Reading " + number + " needs positive, declared x and y uncertainties.");
      continue;
    }
    points.push({id: row.id, x, deltaX, y, deltaY});
  }

  if (xAxis && yAxis) {
    for (const [index, point] of points.entries()) {
      const number = index + 1;
      if (point.x - point.deltaX < xAxis.minimum || point.x + point.deltaX > xAxis.maximum) {
        errors.push("Reading " + number + " x error bar extends beyond the selected axis limits.");
      }
      if (point.y - point.deltaY < yAxis.minimum || point.y + point.deltaY > yAxis.maximum) {
        errors.push("Reading " + number + " y error bar extends beyond the selected axis limits.");
      }
    }
  }

  const xSmallestDivision = xAxis ? xAxis.majorStep / xAxis.minorDivisions : null;
  const ySmallestDivision = yAxis ? yAxis.majorStep / yAxis.minorDivisions : null;

  if (xSmallestDivision !== null && points.some(point => point.deltaX + 1e-10 < xSmallestDivision)) {
    warnings.push("At least one x uncertainty is smaller than one smallest graph division. Choose a finer x scale if the error bar must be visible by at least one division.");
  }
  if (ySmallestDivision !== null && points.some(point => point.deltaY + 1e-10 < ySmallestDivision)) {
    warnings.push("At least one y uncertainty is smaller than one smallest graph division. Choose a finer y scale if the error bar must be visible by at least one division.");
  }
  if (xLeastCount !== null && points.some(point => point.deltaX + 1e-10 < xLeastCount)) {
    warnings.push("An x uncertainty is smaller than the declared instrument least count. Verify its source before plotting.");
  }
  if (yLeastCount !== null && points.some(point => point.deltaY + 1e-10 < yLeastCount)) {
    warnings.push("A y uncertainty is smaller than the declared instrument least count. Verify its source before plotting.");
  }

  return {
    ok: errors.length === 0 && points.length === input.rows.length && xAxis !== null && yAxis !== null,
    errors,
    warnings,
    points,
    xAxis,
    yAxis,
    xSmallestDivision,
    ySmallestDivision
  };
}

export function formatActivityGraphNumber(value: number): string {
  if (Object.is(value, -0)) return "0";
  return Number(value.toPrecision(6)).toString();
}

export function activityGraphTickValues(axis: ActivityGraphAxis): number[] {
  return Array.from({length: axis.majorIntervals + 1}, (_, index) =>
    Number((axis.minimum + index * axis.majorStep).toPrecision(12))
  );
}
