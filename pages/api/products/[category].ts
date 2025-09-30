// pages/api/productsByCategory/[category].ts
import type { NextApiRequest, NextApiResponse } from "next";
import clientPromise from "../../../lib/mongodb";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { category } = req.query;
    console.log("CAT", category );

    const client = await clientPromise;
    const db = client.db("test"); // replace with your DB name
    console.log("📦 DB connection established:", db.databaseName);

    const products = await db
      .collection("jewelries")
      .find({category}) // category field in DB
      .toArray();

    //  console.log("All Products found", products);
    res.status(200).json(products);
   
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
}
