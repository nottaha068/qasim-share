
// // //ye file kaam karegi http://localhost:3000/api/forms ke liye.




// import { json } from "@remix-run/node";
// import prisma from "~/db.server";

// import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";


// export async function loader({ request }: LoaderFunctionArgs) {
//   const forms = await prisma.form.findMany();
//   return json(forms);
// }

// export async function action({ request }: ActionFunctionArgs) {
//   if (request.method === "POST") {
//     // Browser form-data ko parse karo
//     const formData = await request.formData();

//     const name = formData.get("name") as string;
//     const buttonText = formData.get("buttonText") as string;
//     const primaryColor = formData.get("primaryColor") as string;

//     // Database me save karo
//     const form = await prisma.form.create({
//       data: {
//         name,
//         buttonText,
//         primaryColor,
//       },
//     });

//     return json({ success: true, form });
//   }

//   return json({ error: "Method not allowed" }, { status: 405 });
// }





        



    
    
    
