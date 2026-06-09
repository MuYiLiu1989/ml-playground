export interface Point {
  x: number;
  y: number;
}

export interface ClassifiedPoint {
  x: number;
  y: number;
  label: number;
}

export interface ClusterPoint {
  x: number;
  y: number;
  cluster?: number;
}