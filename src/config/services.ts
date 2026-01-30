export interface BviService {
  id: string;
  label: string;
  path: string;
  enabled: boolean;
}

export const BVI_SERVICES: BviService[] = [
  {
    id: "uniform-package",
    label: "Uniform Package",
    path: "/uniform-package",
    enabled: true,
  },
  {
    id: "body-composition",
    label: "Body Composition",
    path: "/body-composition",
    enabled: false,
  },
  {
    id: "linear-measurements",
    label: "Linear Measurements",
    path: "/linear-measurements",
    enabled: false,
  },
  {
    id: "ratios",
    label: "Ratios",
    path: "/ratios",
    enabled: false,
  },
  {
    id: "bvi-health-indicator",
    label: "BVI Health Indicator",
    path: "/bvi-health-indicator",
    enabled: false,
  },
  {
    id: "all-measurements",
    label: "All Measurements",
    path: "/all-measurements",
    enabled: false,
  },
  {
    id: "back-package",
    label: "Back Package",
    path: "/back-package",
    enabled: false,
  },
  {
    id: "neck-package",
    label: "Neck Package",
    path: "/neck-package",
    enabled: false,
  },
  {
    id: "leg-package",
    label: "Leg Package",
    path: "/leg-package",
    enabled: false,
  },
];

export const ENABLED_SERVICES = BVI_SERVICES.filter((s) => s.enabled);

export const DEFAULT_SERVICE_ID = "uniform-package";
