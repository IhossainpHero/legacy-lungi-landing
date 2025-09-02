import dbConnect from "@/lib/dbConnect";
import Product from "@/lib/models/Product";

const uploadImageToImageBB = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.IMAGEBB_API_KEY}`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await res.json();
  if (data.success) {
    return data.data.url;
  } else {
    throw new Error(
      data.error.message || "ImageBB upload failed with an unknown error"
    );
  }
};

export async function POST(req) {
  await dbConnect();

  try {
    const formData = await req.formData();
    const image1 = formData.get("image1");
    const image2 = formData.get("image2");
    const price = formData.get("price");

    if (!image1 || !price) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Image 1 and price are required",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // পুরোনো পণ্যগুলো ডিলিট করা হচ্ছে
    await Product.deleteMany({});

    // নতুন ছবিগুলো ImageBB-তে আপলোড করা হচ্ছে
    const image1Url = await uploadImageToImageBB(image1);

    let image2Url = null;
    if (image2) {
      image2Url = await uploadImageToImageBB(image2);
    }

    // নতুন পণ্য ডাটাবেসে যুক্ত করা হচ্ছে
    const newProduct = await Product.create({
      image1: image1Url,
      image2: image2Url,
      price,
    });

    return new Response(JSON.stringify({ success: true, data: newProduct }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

// GET ফাংশনটি আগের মতোই থাকবে
export async function GET() {
  await dbConnect();
  try {
    const products = await Product.find({});
    return new Response(JSON.stringify({ success: true, data: products }), {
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
