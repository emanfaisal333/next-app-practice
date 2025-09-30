// pages/api/products/[id].ts
import type { NextApiRequest, NextApiResponse } from "next";
import clientPromise from "../../../lib/mongodb";
import { ObjectId } from "mongodb";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const { productId } = req.query;

    if (req.method === "GET") {
      const product = await db
        .collection("jewelries")
        .findOne({ productId });

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      console.log("IN the iddd");
      console.log("Product:", product);
      res.json(product);
    } else {
      res.status(405).json({ message: "Method not allowed" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}
