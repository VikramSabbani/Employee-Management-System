import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getDashboardStats,
  assignManager,
  getReportees,
  getOrganizationTree,
} from "../controllers/employeeController.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/dashboard/stats",
  protect,
  authorize("Super Admin", "HR Manager", "Employee"),
  getDashboardStats,
);
router.patch("/:id/manager", protect, authorize("Super Admin"), assignManager);
router.post(
  "/",
  protect,
  authorize("Super Admin", "HR Manager"),
  createEmployee,
);
router.get(
  "/:id/reportees",
  protect,
  authorize("Super Admin", "HR Manager"),
  getReportees,
);
router.get(
  "/organization/tree",
  protect,
  authorize("Super Admin", "HR Manager", "Employee"),
  getOrganizationTree,
);
router.get(
  "/",
  protect,
  authorize("Super Admin", "HR Manager", "Employee"),
  getEmployees,
);
router.get(
  "/:id",
  protect,
  authorize("Super Admin", "HR Manager", "Employee"),
  getEmployeeById,
);
router.put(
  "/:id",
  protect,
  authorize("Super Admin", "HR Manager", "Employee"),
  updateEmployee,
);
router.delete("/:id", protect, authorize("Super Admin"), deleteEmployee);

export default router;
