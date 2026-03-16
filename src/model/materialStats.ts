export interface MaterialStats {
  totalInStock: number;
  countAffectedMaterial:number;
  countMaterial: number;
  distributionByDivision: Record<string, number>;
  distributionByCategory: Record<string, number>;
  distributionByHealthStatus: Record<string, number>;
  monthlyAssignment: Record<string, number>;  // e.g. "Jan 2025": 42
  monthlyReturnAssignment:  Record<string, number>;  // same keys as above
  dailyAssignment:  Record<string, number>;
  dailyReturnAssignment:  Record<string, number>;
}
