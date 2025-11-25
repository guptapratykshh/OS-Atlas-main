import express, { Response } from "express";
import { authMiddleware, AuthRequest } from "../middleware/authMiddleware.js";
import Mentor from "../models/Mentor.js";
import User from "../models/User.js";
import Payment from "../models/Payment.js";
import Payout from "../models/Payout.js";
import { paiseToRupees } from "../utils/razorpayUtils.js";
import { canAccessFeature } from "../utils/subscriptionUtils.js";
import mongoose from "mongoose";

const router = express.Router();

/**
 * GET /api/mentors/profile
 * Get mentor profile for authenticated user
 */
router.get(
  "/profile",
  authMiddleware,
  async (req: express.Request, res: Response) => {
    try {
      const authReq = req as AuthRequest;
      if (!authReq.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      // Check premium subscription
      const hasAccess = await canAccessFeature(authReq.user.id, "premium");
      if (!hasAccess) {
        return res.status(403).json({
          message: "Premium subscription required",
          error: "Mentor features require a Premium subscription. Please upgrade to access mentor features.",
        });
      }

      const mentor = await Mentor.findOne({ userId: authReq.user.id }).populate(
        "userId",
        "username email avatar"
      );

      if (!mentor) {
        return res.status(404).json({ message: "Mentor profile not found" });
      }

      res.json(mentor);
    } catch (error: any) {
      console.error("Error fetching mentor profile:", error);
      res.status(500).json({
        message: "Failed to fetch mentor profile",
        error: error.message,
      });
    }
  }
);

/**
 * POST /api/mentors/services
 * Add a new service
 */
router.post(
  "/services",
  authMiddleware,
  async (req: express.Request, res: Response) => {
    try {
      const authReq = req as AuthRequest;
      if (!authReq.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      // Check premium subscription
      const hasAccess = await canAccessFeature(authReq.user.id, "premium");
      if (!hasAccess) {
        return res.status(403).json({
          message: "Premium subscription required",
          error: "Mentor features require a Premium subscription. Please upgrade to access mentor features.",
        });
      }

      const { name, price, description, duration } = req.body;

      if (!name || !price) {
        return res.status(400).json({ message: "Name and price are required" });
      }

      // Check if user is a mentor
      const user = await User.findById(authReq.user.id);
      if (!user || user.role !== "mentor") {
        return res.status(403).json({ message: "Only mentors can add services" });
      }

      // Check if listing is paid
      let mentor = await Mentor.findOne({ userId: authReq.user.id });
      if (!mentor) {
        return res.status(404).json({ message: "Mentor profile not found. Please pay listing fee first." });
      }

      if (!mentor.listingPaidTill || mentor.listingPaidTill < new Date()) {
        return res.status(403).json({
          message: "Mentor listing has expired. Please renew your listing.",
        });
      }

      // Convert price to paise
      const priceInPaise = Math.round(price * 100);

      mentor.services.push({
        name,
        price: priceInPaise,
        description,
        duration,
        isActive: true,
      });

      await mentor.save();

      res.json({
        message: "Service added successfully",
        service: mentor.services[mentor.services.length - 1],
      });
    } catch (error: any) {
      console.error("Error adding service:", error);
      res.status(500).json({
        message: "Failed to add service",
        error: error.message,
      });
    }
  }
);

/**
 * PUT /api/mentors/services/:serviceId
 * Update a service
 */
router.put(
  "/services/:serviceId",
  authMiddleware,
  async (req: express.Request, res: Response) => {
    try {
      const authReq = req as AuthRequest;
      if (!authReq.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      // Check premium subscription
      const hasAccess = await canAccessFeature(authReq.user.id, "premium");
      if (!hasAccess) {
        return res.status(403).json({
          message: "Premium subscription required",
          error: "Mentor features require a Premium subscription. Please upgrade to access mentor features.",
        });
      }

      const { serviceId } = req.params;
      const { name, price, description, duration, isActive } = req.body;

      const mentor = await Mentor.findOne({ userId: authReq.user.id });
      if (!mentor) {
        return res.status(404).json({ message: "Mentor profile not found" });
      }

      const service = mentor.services.id(serviceId);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }

      if (name) service.name = name;
      if (price !== undefined) service.price = Math.round(price * 100);
      if (description !== undefined) service.description = description;
      if (duration !== undefined) service.duration = duration;
      if (isActive !== undefined) service.isActive = isActive;

      await mentor.save();

      res.json({
        message: "Service updated successfully",
        service,
      });
    } catch (error: any) {
      console.error("Error updating service:", error);
      res.status(500).json({
        message: "Failed to update service",
        error: error.message,
      });
    }
  }
);

/**
 * DELETE /api/mentors/services/:serviceId
 * Delete a service
 */
router.delete(
  "/services/:serviceId",
  authMiddleware,
  async (req: express.Request, res: Response) => {
    try {
      const authReq = req as AuthRequest;
      if (!authReq.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      // Check premium subscription
      const hasAccess = await canAccessFeature(authReq.user.id, "premium");
      if (!hasAccess) {
        return res.status(403).json({
          message: "Premium subscription required",
          error: "Mentor features require a Premium subscription. Please upgrade to access mentor features.",
        });
      }

      const { serviceId } = req.params;

      const mentor = await Mentor.findOne({ userId: authReq.user.id });
      if (!mentor) {
        return res.status(404).json({ message: "Mentor profile not found" });
      }

      mentor.services = mentor.services.filter(
        (s) => s._id?.toString() !== serviceId
      );

      await mentor.save();

      res.json({ message: "Service deleted successfully" });
    } catch (error: any) {
      console.error("Error deleting service:", error);
      res.status(500).json({
        message: "Failed to delete service",
        error: error.message,
      });
    }
  }
);

/**
 * GET /api/mentors/earnings
 * Get mentor earnings and payout information
 */
router.get(
  "/earnings",
  authMiddleware,
  async (req: express.Request, res: Response) => {
    try {
      const authReq = req as AuthRequest;
      if (!authReq.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      // Check premium subscription
      const hasAccess = await canAccessFeature(authReq.user.id, "premium");
      if (!hasAccess) {
        return res.status(403).json({
          message: "Premium subscription required",
          error: "Mentor features require a Premium subscription. Please upgrade to access mentor features.",
        });
      }

      const mentor = await Mentor.findOne({ userId: authReq.user.id });
      if (!mentor) {
        return res.status(404).json({ message: "Mentor profile not found" });
      }

      const payouts = await Payout.find({ mentorId: authReq.user.id })
        .populate("paymentId")
        .sort({ createdAt: -1 })
        .limit(50);

      res.json({
        totalEarnings: paiseToRupees(mentor.totalEarnings),
        pendingPayouts: paiseToRupees(mentor.pendingPayouts),
        payouts: payouts.map((p) => ({
          ...p.toObject(),
          amount: paiseToRupees(p.amount),
        })),
      });
    } catch (error: any) {
      console.error("Error fetching earnings:", error);
      res.status(500).json({
        message: "Failed to fetch earnings",
        error: error.message,
      });
    }
  }
);

/**
 * GET /api/mentors/:mentorId
 * Get public mentor profile
 */
router.get("/:mentorId", async (req: express.Request, res: Response) => {
  try {
    const { mentorId } = req.params;

    const mentor = await Mentor.findOne({ userId: mentorId })
      .populate("userId", "username email avatar")
      .select("-pendingPayouts -totalEarnings");

    if (!mentor) {
      return res.status(404).json({ message: "Mentor not found" });
    }

    // Check if listing is active
    if (!mentor.listingPaidTill || mentor.listingPaidTill < new Date()) {
      return res.status(403).json({ message: "Mentor listing is not active" });
    }

    // Only return active services
    const activeServices = mentor.services.filter((s) => s.isActive);

    res.json({
      ...mentor.toObject(),
      services: activeServices.map((s) => ({
        ...s.toObject(),
        price: paiseToRupees(s.price),
      })),
    });
  } catch (error: any) {
    console.error("Error fetching mentor:", error);
    res.status(500).json({
      message: "Failed to fetch mentor",
      error: error.message,
    });
  }
});

export default router;

