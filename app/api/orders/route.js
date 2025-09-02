import dbConnect from "@/lib/dbConnect";
import Order from "@/lib/models/Order"; // নিশ্চিত করুন যে আপনার মডেলের নাম Order

export async function POST(req) {
  await dbConnect();

  try {
    const body = await req.json();
    const { name, email, phone, address, shipping, orderItems } = body;

    // এখানে email ফিল্ডের জন্য কোনো আবশ্যিকতা (required check) রাখা হয়নি
    if (!name || !phone || !address || !orderItems) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Name, phone, address, and order items are required",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const newOrder = await Order.create({
      name,
      email: email || "", // যদি email না থাকে, তবে একটি খালি স্ট্রিং সেভ হবে
      phone,
      address,
      shipping,
      orderItems,
      orderDate: new Date(),
    });

    return new Response(JSON.stringify({ success: true, data: newOrder }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

export async function GET() {
  await dbConnect();
  try {
    const orders = await Order.find({});
    return new Response(JSON.stringify({ success: true, data: orders }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
