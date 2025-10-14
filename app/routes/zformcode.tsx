// // app/routes/app.form.tsx
// import React, { useState,useEffect } from "react";
// import {
//   Card,
//   Text,
//   Button,
//   ButtonGroup,
//   Select,
//   Box,
//   InlineStack,
//   BlockStack,
//   Icon,
//   Page,
//   TextField,
//   Scrollable,
//   Banner,
// } from "@shopify/polaris";

//import { Database } from "lucide-react"

// import {
//   PlusIcon,
//   DuplicateIcon,
//   DragHandleIcon,
//   DeleteIcon,
//   SettingsIcon,
//   TextTitleIcon,
//   ImagesIcon,
//   ReceiptDollarFilledIcon,
//   EmailIcon,
//   PhoneIcon,
//   LocationIcon,
//   ViewIcon,
//   SaveIcon,
// } from "@shopify/polaris-icons";
// import { FaWhatsapp } from "react-icons/fa";
// import { SaveBar, TitleBar } from "@shopify/app-bridge-react";
// import { useFetcher } from "@remix-run/react";

// import type {
//   DragEndEvent} from "@dnd-kit/core";
// import {
//   DndContext,
//   closestCenter,
//   KeyboardSensor,
//   PointerSensor,
//   useSensor,
//   useSensors
// } from "@dnd-kit/core";

// import {
//   arrayMove,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   useSortable,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";

// import { json } from "@remix-run/node";
// import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
// import prisma from "~/db.server";

// // ----------------------------
// // BACKEND ACTION FUNCTION - Form save karne ke liye
// // ----------------------------
// export async function action({ request }: ActionFunctionArgs) {
//   try {
//     // 1) Parse payload
//     const payload = await request.json();
//     // Delete action handle karo
//     if (payload.action === "delete") {
//       await prisma.form.delete({
//         where: { id: payload.formId }
//       });
//       return json({ success: true, message: "Form deleted successfully" });
//     }
//     const { formName, buttonText, primaryColor, fields, sessionId } = payload;

//     if (!formName || !Array.isArray(fields)) {
//       return json({ success: false, error: "Invalid payload" }, { status: 400 });
//     }

//     // 2) Find session row
//     let session;
//     if (sessionId) {
//       // Testing: if frontend sends a sessionId
//       session = await prisma.session.findUnique({ where: { id: sessionId } });
//     } else {
//       // Production: dynamic session fetch from shop
//       const shop = request.headers.get("x-shopify-shop-domain");
//       if (!shop) {
//         return json({ success: false, error: "Shop not found in request" }, { status: 401 });
//       }
//       session = await prisma.session.findFirst({
//         where: { shop },
//         orderBy: { expires: "desc" },
//       });
//     }

//     if (!session) {
//       return json({ success: false, error: "No session found" }, { status: 401 });
//     }

//     // 3) Save form to database
//     const savedForm = await prisma.form.create({
//       data: {
//         name: formName,
//         buttonText,
//         primaryColor,
//         sessionId: session.id,
//         fields: fields, // ✅ direct JSON array
//       },
//     });

//     return json({ success: true, form: savedForm });
//   } catch (error) {
//     console.error("❌ Error saving form:", error);
//     return json({ success: false, error: "Database error" }, { status: 500 });
//   }
// }

// // ----------------------------
// // LOADER FUNCTION - Existing forms load karne ke liye
// // ----------------------------
// export async function loader({ request }: LoaderFunctionArgs) {
//   try {
//     const shop = request.headers.get("x-shopify-shop-domain");
//     if (!shop) {
//       return json({ success: false, error: "Shop not found" }, { status: 401 });
//     }

//     const session = await prisma.session.findFirst({
//       where: { shop },
//       orderBy: { expires: "desc" },
//     });

//     if (!session) {
//       return json({ success: false, error: "No session found" }, { status: 401 });
//     }

//     const forms = await prisma.form.findMany({
//       where: { sessionId: session.id },
//       orderBy: { createdAt: "desc" },
//     });

//     return json({ success: true, forms });
//   } catch (error) {
//     console.error("❌ Error loading forms:", error);
//     return json({ success: false, error: "Database error" }, { status: 500 });
//   }
// }

// // ---------- SortableItem Component ----------

// function SortableItem({
//   field,
//   onDelete,
//   onToggleSettings,
//   onUpdateField,
//   activeSettingsId,
// }: {
//   field: any;
//   onDelete: (id: number) => void;
//   onToggleSettings: (id: number) => void;
//   onUpdateField: (id: number, key: string, value: any) => void;
//   activeSettingsId: number | null;
// }) {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//     isDragging,
//   } = useSortable({ id: field.id });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity: isDragging ? 0.5 : 1,
//   };

//   const colorPickerStyle = {
//     width: "50px",
//     height: "20px",
//     borderRadius: "4px",
//     border: "1px solid #d1d5db",
//     cursor: "pointer",
//     padding: "0",
//     margin: "0",
//     verticalAlign: "middle",
//   };

//   return (
//     <div ref={setNodeRef} style={style}>
//       <Card padding="300">
//         <InlineStack align="space-between" blockAlign="center">
//           <InlineStack gap="500" blockAlign="center">
//             <div
//               {...attributes}
//               {...listeners}
//               style={{ cursor: isDragging ? "grabbing" : "grab" }}
//             >
//               <Icon source={DragHandleIcon} tone="subdued" />
//             </div>
//             <Icon source={field.icon} tone="primary" />
//             <BlockStack>
//               <Text as="p" variant="headingMd">{field.title}</Text>
//               <Text as="p" variant="bodySm" tone="subdued">{field.subtitle}</Text>
//             </BlockStack>
//           </InlineStack>
//           <InlineStack gap="400">
//             <Button
//               variant="plain"
//               icon={SettingsIcon}
//               onClick={() => onToggleSettings(field.id)}
//             />
//             <Button
//               variant="plain"
//               icon={DeleteIcon}
//               onClick={() => onDelete(field.id)}
//             />
//           </InlineStack>
//         </InlineStack>
//       </Card>

//       {activeSettingsId === field.id && (
//         <Card>
//           <BlockStack gap="300">
//             {/* Field title ke liye input */}
//             <input
//               value={field.title}
//               onChange={(e) => onUpdateField(field.id, "title", e.target.value)}
//               placeholder="Field Label"
//               style={{
//                 padding: "8px",
//                 borderRadius: "6px",
//                 border: "1px solid #ccc",
//                 width: "100%",
//                 height: "40px",
//               }}
//             />

//             {/* Field placeholder ke liye input */}
//             <input
//               value={field.placeholder}
//               onChange={(e) => onUpdateField(field.id, "placeholder", e.target.value)}
//               placeholder="Placeholder"
//               style={{
//                 padding: "8px",
//                 borderRadius: "6px",
//                 border: "1px solid #ccc",
//                 width: "100%",
//                 height: "40px",
//               }}
//             />

//             {/* Field width aur required settings */}
//             <InlineStack gap="200" blockAlign="center" wrap={false}>
//               <Box width="50%">
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Width</Text>
//                 <select
//                   value={field.width}
//                   onChange={(e) => onUpdateField(field.id, "width", e.target.value)}
//                   style={{
//                     width: "100%",
//                     padding: "8px",
//                     borderRadius: "6px",
//                     border: "1px solid #ccc",
//                     height: "40px",
//                   }}
//                 >
//                   <option value="full">Full Width</option>
//                   <option value="half">Half Width</option>
//                   <option value="third">Third Width</option>
//                 </select>
//               </Box>
//               <Box width="50%">
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Required</Text>
//                 <select
//                   value={field.required ? "required" : "optional"}
//                   onChange={(e) => onUpdateField(field.id, "required", e.target.value === "required")}
//                   style={{
//                     width: "100%",
//                     padding: "8px",
//                     borderRadius: "6px",
//                     border: "1px solid #ccc",
//                     height: "40px",
//                   }}
//                 >
//                   <option value="required">Yes</option>
//                   <option value="optional">No</option>
//                 </select>
//               </Box>
//             </InlineStack>

//             {/* Font size for Form Title */}
//             {field.subtitle === "Form-Title" && (
//               <Box>
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Font Size</Text>
//                 <select
//                   value={field.fontSize || "24px"}
//                   onChange={(e) => onUpdateField(field.id, "fontSize", e.target.value)}
//                   style={{
//                     width: "100%",
//                     padding: "8px",
//                     borderRadius: "6px",
//                     border: "1px solid #ccc",
//                     height: "40px",
//                   }}
//                 >
//                   <option value="16px">Small</option>
//                   <option value="20px">Medium</option>
//                   <option value="24px">Large</option>
//                   <option value="28px">Extra Large</option>
//                   <option value="32px">XXL</option>
//                 </select>
//               </Box>
//             )}

//             {/* Offer text for Quantity Offer */}
//             {field.subtitle === "Quantity Offer" && (
//               <Box>
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Offer Text</Text>
//                 <input
//                   value={field.offerText || ""}
//                   onChange={(e) => onUpdateField(field.id, "offerText", e.target.value)}
//                   placeholder="Enter offer text"
//                   style={{
//                     width: "100%",
//                     padding: "8px",
//                     borderRadius: "6px",
//                     border: "1px solid #ccc",
//                     height: "40px",
//                   }}
//                 />
//               </Box>
//             )}

//             {/* Gift details for Free Gift */}
//             {field.subtitle === "Free Gift" && (
//               <BlockStack gap="200">
//                 <Box>
//                   <Text as="span" variant="bodyMd" fontWeight="bold">Gift Name</Text>
//                   <input
//                     value={field.giftName || ""}
//                     onChange={(e) => onUpdateField(field.id, "giftName", e.target.value)}
//                     placeholder="Enter gift name"
//                     style={{
//                       width: "100%",
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   />
//                 </Box>
//                 <Box>
//                   <Text as="span" variant="bodyMd" fontWeight="bold">Gift Description</Text>
//                   <input
//                     value={field.giftDescription || ""}
//                     onChange={(e) => onUpdateField(field.id, "giftDescription", e.target.value)}
//                     placeholder="Enter gift description"
//                     style={{
//                       width: "100%",
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   />
//                 </Box>
//               </BlockStack>
//             )}

//             {/* Field styling options - background, border aur text color */}
//             <BlockStack gap="300">
//               <Text as="span" variant="bodyMd" fontWeight="bold">Field Styling</Text>

//               <InlineStack gap="200" blockAlign="center" wrap={false}>
//                 {/* For Submit Button, remove border color option */}
//                 {field.subtitle === "Submit Button"
//                   ? ["bgColor", "textColor"].map((colorKey) => (
//                       <BlockStack key={colorKey} gap="100">
//                         <Text as="span" variant="bodySm" fontWeight="bold">
//                           {colorKey === "bgColor" ? "Background" : "Text"}
//                         </Text>
//                         <InlineStack gap="200" blockAlign="center">
//                           <input
//                             type="color"
//                             value={field[colorKey as keyof typeof field] as string}
//                             onChange={(e) => onUpdateField(field.id, colorKey, e.target.value)}
//                             style={colorPickerStyle}
//                           />
//                           <Text as="span" variant="bodySm">
//                             {field[colorKey as keyof typeof field] as string}
//                           </Text>
//                         </InlineStack>
//                       </BlockStack>
//                     ))
//                   : ["bgColor", "borderColor", "textColor"].map((colorKey) => (
//                       <BlockStack key={colorKey} gap="100">
//                         <Text as="span" variant="bodySm" fontWeight="bold">
//                           {colorKey === "bgColor" ? "Background" : colorKey === "borderColor" ? "Border" : "Text"}
//                         </Text>
//                         <InlineStack gap="200" blockAlign="center">
//                           <input
//                             type="color"
//                             value={field[colorKey as keyof typeof field] as string}
//                             onChange={(e) => onUpdateField(field.id, colorKey, e.target.value)}
//                             style={colorPickerStyle}
//                           />
//                           <Text as="span" variant="bodySm">
//                             {field[colorKey as keyof typeof field] as string}
//                           </Text>
//                         </InlineStack>
//                       </BlockStack>
//                     ))}
//               </InlineStack>
//             </BlockStack>

//             {/* ✅ ANIMATIONS SECTION - Sirf Submit Button ke liye */}
//             {field.subtitle === "Submit Button" && (
//               <BlockStack gap="300">
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Background Gradient</Text>

//                 <BlockStack gap="100">
//                   <Text as="span" variant="bodySm" fontWeight="bold">Gradient</Text>
//                   <select
//                     value={field.gradient || "none"}
//                     onChange={(e) => onUpdateField(field.id, "gradient", e.target.value)}
//                     style={{
//                       width: "100%",
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   >
//                     <option value="none">No Gradient</option>
//                     <option value="linear-gradient(to right, #ff7e5f, #feb47b)">Sunset</option>
//                     <option value="linear-gradient(to right, #4facfe, #00f2fe)">Ocean</option>
//                     <option value="linear-gradient(to right, #43e97b, #38f9d7)">Emerald</option>
//                     <option value="linear-gradient(to right, #fa709a, #fee140)">Sunflower</option>
//                     <option value="linear-gradient(to right, #a8edea, #fed6e3)">Pastel</option>
//                     <option value="linear-gradient(to right, #ff9a9e, #fad0c4)">Pink</option>
//                     <option value="linear-gradient(to right, #ffecd2, #fcb69f)">Peach</option>
//                     <option value="linear-gradient(to right, #a18cd1, #fbc2eb)">Purple</option>
//                     <option value="linear-gradient(to right, #84fab0, #8fd3f4)">Aqua</option>
//                   </select>
//                 </BlockStack>

//                 {/* Animation settings for Submit Button */}
//                 <BlockStack gap="100">
//                   <Text as="span" variant="bodyMd" fontWeight="bold">Button Animation</Text>
//                   <select
//                     value={field.animation || "none"}
//                     onChange={(e) => onUpdateField(field.id, "animation", e.target.value)}
//                     style={{
//                       width: "100%",
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   >
//                     <option value="none">No Animation</option>
//                     <option value="vibrate-left-right">Vibrate Left-Right</option>
//                     <option value="vibrate-top-bottom">Vibrate Top-Bottom</option>
//                     <option value="pulse">Pulse</option>
//                     <option value="bounce">Bounce</option>
//                     <option value="shake">Shake</option>
//                     <option value="flash">Flash</option>
//                   </select>
//                 </BlockStack>
//               </BlockStack>
//             )}
//           </BlockStack>
//         </Card>
//       )}
//     </div>
//   );
// }

// // ---------- MAIN FORM BUILDER COMPONENT ----------
// export default function FormBuilder() {
//  // const shopify = useAppBridge();
  
//   // MAIN FORM BUILDER COMPONENT ke andar - useState ke baad
//   const fetcher = useFetcher<typeof loader>();

// // Loader data fetch karne ke liye - useEffect mein
// useEffect(() => {
//   if (fetcher.state === "idle" && !fetcher.data) {
//     fetcher.load("/app/forms");
//   }
// }, [fetcher]);

// // Forms state update karne ke liye
// useEffect(() => {
//   if (
//     fetcher.data?.success &&
//     "forms" in (fetcher.data as any) &&
//     Array.isArray((fetcher.data as any).forms)
//   ) {
//     setForms((fetcher.data as any).forms);
//   }
// }, [fetcher.data]);

//   // Forms state
//   const [forms, setForms] = useState<any[]>([
//     {
//       id: "default",
//       name: "Default COD Form",
//       fields: [
//         {
//           id: 1,
//           title: "Form Title",
//           subtitle: "Form-Title",
//           icon: TextTitleIcon,
//           required: false,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "",
//           titleText: "Order Now - Cash on Delivery",
//           subtitleText: "",
//           fontSize: "24px",
//         },
//         {
//           id: 2,
//           title: "Product Section",
//           subtitle: "product",
//           icon: ImagesIcon,
//           required: false,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "",
//           productName: "Premium Wireless Headphones",
//           price: "$89.99",
//           originalPrice: "$129.99",
//           quantity: 1,
//         },
//         {
//           id: 3,
//           title: "Quantity Offer",
//           subtitle: "Quantity Offer",
//           icon: ReceiptDollarFilledIcon,
//           required: false,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "",
//           offerText: "Buy 2+ items and save 15%!",
//         },
//         {
//           id: 4,
//           title: "Free Gift",
//           subtitle: "Free Gift",
//           icon: ImagesIcon,
//           required: false,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "",
//           giftName: "Free Gift: Carrying Case",
//           giftDescription: "With any purchase",
//         },
//         {
//           id: 5,
//           title: "Full Name",
//           subtitle: "text",
//           icon: TextTitleIcon,
//           required: true,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "Enter your name",
//         },
//         {
//           id: 6,
//           title: "Email Address",
//           subtitle: "email",
//           icon: EmailIcon,
//           required: true,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "Enter your email",
//         },
//         {
//           id: 7,
//           title: "Phone Number",
//           subtitle: "phone",
//           icon: PhoneIcon,
//           required: true,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "Enter your phone",
//         },
//         {
//           id: 8,
//           title: "Delivery Address",
//           subtitle: "textarea",
//           icon: LocationIcon,
//           required: true,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "Enter delivery address",
//         },
//         // Submit Button field ko update karo forms state mein
//         {
//           id: 9,
//           title: "Submit Button",
//           subtitle: "Submit Button",
//           icon: SaveIcon,
//           required: false,
//           width: "full",
//           bgColor: "#008060",
//           textColor: "#ffffff",
//           buttonText: "Place Order",
//           gradient: "none", // ✅ Added
//           animation: "none", // ✅ Added
//         }
//       ],
//       settings: {
//         formTitle: "Order Now - Cash on Delivery",
//         buttonText: "Place Order",
//         primaryColor: "#008060",
//       },
//     },
//   ]);

//   // State variables
//   const [selectedFormId, setSelectedFormId] = useState("default");
//   const [activeSettingsId, setActiveSettingsId] = useState<number | null>(null);
//   const [newFormName, setNewFormName] = useState("");
//   const [showNewForm, setShowNewForm] = useState(false);
//   const [selectedFieldType, setSelectedFieldType] = useState("");
//   const [fieldCategory, setFieldCategory] = useState<"standard" | "custom">("standard");
//   const [saveBarVisible, setSaveBarVisible] = useState(false);
//   const [showBanner, setShowBanner] = useState(false);
//   const [bannerStatus, setBannerStatus] = useState<"success" | "critical">("success");
//   const [bannerMessage, setBannerMessage] = useState("");

//   const selectedFormIndex = forms.findIndex((f) => f.id === selectedFormId);
//   const selectedForm = forms[selectedFormIndex];

//   // Field types
//   const standardFieldTypes = [
//     { label: "Text Input", value: "text" },
//     { label: "Email", value: "email" },
//     { label: "Phone", value: "phone" },
//     { label: "Textarea", value: "textarea" },
//     { label: "Number", value: "number" },
//     { label: "Date", value: "date" },
//     { label: "Dropdown", value: "dropdown" },
//     { label: "Country List", value: "country" },
//     { label: "State/Province", value: "state" },
//     { label: "City", value: "city" },
//     { label: "Form Title", value: "Form-Title" },
//     { label: "Product Section", value: "product" },
//     { label: "Quantity Offer", value: "Quantity Offer" },
//     { label: "Free Gift", value: "Free Gift" },
//     { label: "Submit Button", value: "Submit Button" },
//   ];

//   const customFieldTypes = [
//     { label: "WhatsApp Button", value: "WhatsApp Button" },
//     { label: "Text/HTML Field", value: "Text/HTML Field" },
//     { label: "Image Field", value: "Image Field" },
//     { label: "Input Field", value: "Input Field" },
//     { label: "order summary", value: "order Summary" },
//   ];

//   // DnD sensors
//   const sensors = useSensors(
//     useSensor(PointerSensor),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     }),
//   );

//   // Handlers
//   const handleCategoryChange = (category: "standard" | "custom") => {
//     setFieldCategory(category);
//     const firstOption = category === "standard" ? standardFieldTypes[0].value : customFieldTypes[0].value;
//     setSelectedFieldType(firstOption);
//   };

//   const handleDragEnd = (event: DragEndEvent) => {
//     const { active, over } = event;
//     if (!over) return;
//     if (active.id !== over.id) {
//       const newFields = arrayMove(
//         selectedForm.fields,
//         selectedForm.fields.findIndex((f: any) => f.id === active.id),
//         selectedForm.fields.findIndex((f: any) => f.id === over.id),
//       );

//       const updatedForms = [...forms];
//       updatedForms[selectedFormIndex].fields = newFields;
//       setForms(updatedForms);
//       setSaveBarVisible(true);
//     }
//   };

//   const handleDelete = (id: number) => {
//     const updatedForms = [...forms];
//     updatedForms[selectedFormIndex].fields = updatedForms[selectedFormIndex].fields.filter((f: any) => f.id !== id);
//     setForms(updatedForms);
//     setSaveBarVisible(true);
//   };

//   const handleToggleSettings = (id: number) => {
//     setActiveSettingsId((prev) => (prev === id ? null : id));
//   };

//   const handleUpdateField = (id: number, key: string, value: any) => {
//     const updatedForms = [...forms];
//     updatedForms[selectedFormIndex].fields = updatedForms[selectedFormIndex].fields.map((f: any) =>
//       f.id === id ? { ...f, [key]: value } : f
//     );
//     setForms(updatedForms);
//     setSaveBarVisible(true);
//   };

//   const addNewField = () => {
//     if (!selectedFieldType) return;
//     const newId = Date.now();
//     let newField: any;

//     if (fieldCategory === "standard") {
//       switch (selectedFieldType) {
//         case "text":
//         case "email":
//         case "phone":
//         case "textarea":
//         case "number":
//         case "date":
//         case "dropdown":
//         case "country":
//         case "state":
//         case "city":
//           newField = {
//             id: newId,
//             title: selectedFieldType.charAt(0).toUpperCase() + selectedFieldType.slice(1),
//             subtitle: selectedFieldType,
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: `Enter your ${selectedFieldType}`,
//           };
//           break;
//         case "Form-Title":
//           newField = {
//             id: newId,
//             title: "Form Title",
//             subtitle: "Form-Title",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             titleText: "Order Now - Cash on Delivery",
//             subtitleText: "",
//             fontSize: "24px",
//           };
//           break;
//         case "product":
//           newField = {
//             id: newId,
//             title: "Product Section",
//             subtitle: "product",
//             icon: ImagesIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             productName: "Premium Wireless Headphones",
//             price: "$89.99",
//             originalPrice: "$129.99",
//             quantity: 1,
//           };
//           break;
//         case "Quantity Offer":
//           newField = {
//             id: newId,
//             title: "Quantity Offer",
//             subtitle: "Quantity Offer",
//             icon: ReceiptDollarFilledIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             offerText: "Buy 2+ items and save 15%!",
//           };
//           break;
//         case "Free Gift":
//           newField = {
//             id: newId,
//             title: "Free Gift",
//             subtitle: "Free Gift",
//             icon: ImagesIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             giftName: "Free Gift: Carrying Case",
//             giftDescription: "With any purchase",
//           };
//           break;
//         case "Submit Button":
//           newField = {
//             id: newId,
//             title: "Submit Button",
//             subtitle: "Submit Button",
//             icon: SaveIcon,
//             required: false,
//             width: "full",
//             bgColor: "#008060",
//             textColor: "#ffffff",
//             buttonText: "Place Order",
//           };
//           break;
//         default:
//           newField = {
//             id: newId,
//             title: selectedFieldType.charAt(0).toUpperCase() + selectedFieldType.slice(1),
//             subtitle: selectedFieldType,
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: `Enter your ${selectedFieldType}`,
//           };
//       }
//     } else {
//       // Custom fields handling
//       switch (selectedFieldType) {
//         case "WhatsApp Button":
//           newField = {
//             id: newId,
//             title: "WhatsApp Button",
//             subtitle: "WhatsApp Button",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//           };
//           break;
//         case "Text/HTML Field":
//           newField = {
//             id: newId,
//             title: "Text/HTML Field",
//             subtitle: "Text/HTML Field",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             html: "<p>Custom Text/HTML</p>",
//           };
//           break;
//         case "Image Field":
//           newField = {
//             id: newId,
//             title: "Image Field",
//             subtitle: "Image Field",
//             icon: ImagesIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             imageUrl: "https://via.placeholder.com/300",
//           };
//           break;
//         case "Input Field":
//           newField = {
//             id: newId,
//             title: "Custom Input",
//             subtitle: "Input Field",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "Enter your text here",
//           };
//           break;
//         case "order Summary":
//           newField = {
//             id: newId,
//             title: "Order Summary",
//             subtitle: "order Summary",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//           };
//           break;
//         default:
//           newField = {
//             id: newId,
//             title: selectedFieldType.charAt(0).toUpperCase() + selectedFieldType.slice(1),
//             subtitle: selectedFieldType,
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: `Enter your ${selectedFieldType}`,
//           };
//       }
//     }

//     const updatedForms = [...forms];
//     updatedForms[selectedFormIndex].fields.push(newField);
//     setForms(updatedForms);
//     setSelectedFieldType("");
//     setSaveBarVisible(true);
//   };

//   const handleFormSettingsChange = (key: string, value: any) => {
//     const updatedForms = [...forms];
//     updatedForms[selectedFormIndex].settings[key] = value;

//     if (key === "formTitle") {
//       updatedForms[selectedFormIndex].fields = updatedForms[selectedFormIndex].fields.map((f: any) =>
//         f.subtitle === "Form-Title" ? { ...f, titleText: value } : f
//       );
//     }

//     if (key === "buttonText" || key === "primaryColor") {
//       updatedForms[selectedFormIndex].fields = updatedForms[selectedFormIndex].fields.map((f: any) => {
//         if (f.subtitle === "Submit Button") {
//           return {
//             ...f,
//             buttonText: key === "buttonText" ? value : f.buttonText,
//             bgColor: key === "primaryColor" ? value : f.bgColor,
//           };
//         }
//         return f;
//       });
//     }

//     setForms(updatedForms);
//     setSaveBarVisible(true);
//   };

//   const handleAddNewForm = () => {
//     if (!newFormName.trim()) return;
//     const newId = newFormName.toLowerCase().replace(/\s+/g, "-");
//     setForms((prev) => [
//       ...prev,
//       {
//         id: newId,
//         name: newFormName,
//         fields: [],
//         settings: {
//           formTitle: newFormName,
//           buttonText: "Submit",
//           primaryColor: "#000000",
//         },
//       },
//     ]);
//     setSelectedFormId(newId);
//     setNewFormName("");
//     setShowNewForm(false);
//     setSaveBarVisible(true);
//   };

//   const handleDuplicateForm = () => {
//     const timestamp = Date.now();
//     const newId = `${selectedFormId}-copy-${timestamp}`;
//     const copy = JSON.parse(JSON.stringify(selectedForm));
//     copy.id = newId;
//     copy.name = selectedForm.name + " (copy)";
//     setForms((prev) => [...prev, copy]);
//     setSelectedFormId(newId);
//     setSaveBarVisible(true);
//   };

//   // REPLACE existing handleDeleteForm function with this:

// const handleDeleteForm = async (id: string) => {
//   try {
//     // Backend delete request using fetcher
//     const payload = {
//       action: "delete",
//       formId: id
//     };

//     fetcher.submit(JSON.stringify(payload), {
//       method: "POST",
//       encType: "application/json",
//     });

//     // Local state update immediately for better UX
//     setForms((prev) => prev.filter((f) => f.id !== id));
    
//     // Set to default form if current form is being deleted
//     if (selectedFormId === id) {
//       setSelectedFormId("default");
//     }
    
//     setSaveBarVisible(true);
    
//   } catch (error) {
//     console.error("❌ Error deleting form:", error);
//     setBannerStatus("critical");
//     setBannerMessage("Error deleting form. Please try again.");
//     setShowBanner(true);
//   }
// };
//   // Delete form ke liye new function


//   const changeQuantity = (fieldId: number, delta: number) => {
//     const updatedForms = [...forms];
//     const field = updatedForms[selectedFormIndex].fields.find((f: any) => f.id === fieldId);
//     if (field && typeof field.quantity === "number") {
//       field.quantity = Math.max(0, field.quantity + delta);
//       setForms(updatedForms);
//       setSaveBarVisible(true);
//     }
//   };



//   // ✅ BACKEND INTEGRATION - Save form using Remix action
//   const handleSave = async () => {
//     try {
//       const selectedForm = forms[selectedFormIndex];
      
//       // Temporary sessionId for testing - production mein yeh automatically handle hoga
//       const sessionId = "offline_usama351.myshopify.com";

//       const payload = {
//         formName: selectedForm.settings.formTitle,
//         buttonText: selectedForm.settings.buttonText,
//         primaryColor: selectedForm.settings.primaryColor,
//         fields: selectedForm.fields,
//         sessionId,
//       };

//       // Use fetcher to call the backend action
//       fetcher.submit(JSON.stringify(payload), {
//         method: "POST",
//         encType: "application/json",
//       });

//       setSaveBarVisible(false);
//       setBannerStatus("success");
//       setBannerMessage("Form saved successfully!");
//       setShowBanner(true);

//     } catch (error) {
//       console.error("❌ Error saving form:", error);
//       setBannerStatus("critical");
//       setBannerMessage("Error saving form. Please try again.");
//       setShowBanner(true);
//     }
//   };
//   // Save response handle karne ke liye
//     useEffect(() => {
//       if (fetcher.data) {
//         if (fetcher.data.success) {
//           setSaveBarVisible(false);
//           setBannerStatus("success");
//           setBannerMessage("Form saved successfully!");
//           setShowBanner(true);
//         } else {
//           setBannerStatus("critical");
//           setBannerMessage(
//             "error" in fetcher.data
//               ? (fetcher.data as { error?: string }).error || "Error saving form"
//               : "Error saving form"
//           );
//           setShowBanner(true);
//         }
//       }
//     }, [fetcher.data]);

//   const handleDiscard = () => {
//     setSaveBarVisible(false);
//   };

//   const handlePreview = () => {
//     console.log("Preview clicked");
//   };

//   // Width style helper
//   // Helper functions component ke andar add karo
// const getWidthStyle = (width: string) => {
//   switch (width) {
//     case "full": return { width: "100%" };
//     case "half": return { width: "48%" };
//     case "third": return { width: "31%" };
//     default: return { width: "100%" };
//   }
// };

// const getInputType = (subtitle: string) => {
//   switch (subtitle) {
//     case "email": return "email";
//     case "phone": return "tel";
//     case "number": return "number";
//     case "date": return "date";
//     default: return "text";
//   }
// };

// const quantityButtonStyle = {
//   backgroundColor: "#f3f4f6",
//   border: "1px solid #d1d5db",
//   color: "#374151",
//   borderRadius: "4px",
//   width: "30px",
//   height: "30px",
//   cursor: "pointer",
//   fontSize: "16px",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center"
// };

// // Get animation style based on selected animation
// const getAnimationStyle = (animation: string) => {
//   switch (animation) {
//     case "vibrate-left-right":
//       return { animation: "vibrateLeftRight 0.5s infinite" };
//     case "vibrate-top-bottom":
//       return { animation: "vibrateTopBottom 0.5s infinite" };
//     case "pulse":
//       return { animation: "pulse 2s infinite" };
//     case "bounce":
//       return { animation: "bounce 1s infinite" };
//     case "shake":
//       return { animation: "shake 0.5s infinite" };
//     case "flash":
//       return { animation: "flash 1s infinite" };
//     default:
//       return {};
//   }
// };



//   return (
//     <Page fullWidth>
//       {/* CSS Animations component ke return statement mein add karo*/}
// <style>
//   {`
//     @keyframes vibrateLeftRight {
//       0%, 100% { transform: translateX(0); }
//       25% { transform: translateX(-5px); }
//       75% { transform: translateX(5px); }
//     }
    
//     @keyframes vibrateTopBottom {
//       0%, 100% { transform: translateY(0); }
//       25% { transform: translateY(-5px); }
//       75% { transform: translateY(5px); }
//     }
    
//     @keyframes pulse {
//       0%, 100% { transform: scale(1); }
//       50% { transform: scale(1.05); }
//     }
    
//     @keyframes bounce {
//       0%, 100% { transform: translateY(0); }
//       50% { transform: translateY(-10px); }
//     }
    
//     @keyframes shake {
//       0%, 100% { transform: translateX(0); }
//       10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
//       20%, 40%, 60%, 80% { transform: translateX(5px); }
//     }
    
//     @keyframes flash {
//       0%, 100% { opacity: 1; }
//       50% { opacity: 0.7; }
//     }
//   `}
// </style>
//       <TitleBar title="Form Builder" />

//       {showBanner && (
//         <Box paddingBlockStart="200">
//           <Banner tone={bannerStatus} onDismiss={() => setShowBanner(false)}>
//             {bannerMessage}
//           </Banner>
//         </Box>
//       )}

//       {/* Header Section */}
//       <Box paddingBlockStart="0" padding="200">
//         <InlineStack align="space-between" blockAlign="center">
//           <BlockStack gap="0">
//             <Text as="p" variant="headingXl">Form Builder</Text>
//             <Text as="p" variant="bodyMd">
//               Design and customize your COD order forms with drag-and-drop simplicity.
//             </Text>
//           </BlockStack>
//           <InlineStack gap="200">
//             <Button icon={ViewIcon} variant="secondary" size="medium" onClick={handlePreview}>
//               Preview
//             </Button>
//             <Button icon={SaveIcon} variant="primary" size="medium" tone="success" onClick={handleSave}>
//               Save Form
//             </Button>
//           </InlineStack>
//         </InlineStack>
//       </Box>

//       {/* Form Selection */}
//       <Box padding="300">
//         <Card>
//           <BlockStack gap="400">
//             <BlockStack gap="0">
//               <Text as="p" variant="headingXl">Select Form</Text>
//               <Text as="p" variant="bodyMd">Choose which form to edit or create a new one.</Text>
//             </BlockStack>

//             <InlineStack wrap={false} blockAlign="center" gap="1000">
//               <Select
//                 label="Select Form"
//                 labelHidden
//                 options={forms.map((f) => ({ label: f.name, value: f.id }))}
//                 value={selectedFormId}
//                 onChange={(value) => setSelectedFormId(value)}
//               />

//               {showNewForm ? (
//                 <InlineStack gap="400">
//                   <input
//                     placeholder="Enter form name"
//                     value={newFormName}
//                     onChange={(e) => setNewFormName(e.target.value)}
//                     style={{
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   />
//                   <ButtonGroup>
//                     <Button tone="success" variant="primary" onClick={handleAddNewForm}>
//                       Add
//                     </Button>
//                     <Button onClick={() => setShowNewForm(false)}>Cancel</Button>
//                   </ButtonGroup>
//                 </InlineStack>
//               ) : (
//                 <Button icon={PlusIcon} size="large" onClick={() => setShowNewForm(true)}>
//                   New Form
//                 </Button>
//               )}

//               <Button icon={DuplicateIcon} size="large" onClick={handleDuplicateForm}>
//                 Duplicate
//               </Button>

//               {selectedFormId !== "default" && (
//                 <Button icon={DeleteIcon} size="large" tone="critical" onClick={() => handleDeleteForm(selectedFormId)}>
//                   Delete
//                 </Button>
//               )}
//             </InlineStack>
//           </BlockStack>
//         </Card>
//       </Box>
      

//       {/* ---------- Fields + Preview Section ---------- */}
//           <Box padding="300">
//             <InlineStack gap="1000" align="start" wrap={false}>
//               {/* Left: Fields + Settings - Width 50% */}
//               <Box width="50%">
//                 <Card>
//                   <Box padding="200">
//                     <Text as="p" variant="headingXl">Form Fields</Text>
//                     <Text as="p" variant="bodyMd">
//                       Drag and drop to reorder fields. Click settings to customize.
//                     </Text>
//                   </Box>

//                   <DndContext
//                     sensors={sensors}
//                     collisionDetection={closestCenter}
//                     onDragEnd={handleDragEnd}
//                   >
//                     <SortableContext
//                       items={selectedForm.fields.map((f: any) => f.id)}
//                       strategy={verticalListSortingStrategy}
//                     >
//                       <BlockStack gap="500">
//                         {selectedForm.fields.map((field: any) => (
//                           <SortableItem
//                             key={field.id}
//                             field={field}
//                             onDelete={handleDelete}
//                             onToggleSettings={handleToggleSettings}
//                             onUpdateField={handleUpdateField}
//                             activeSettingsId={activeSettingsId}
//                           />
//                         ))}
//                       </BlockStack>
//                     </SortableContext>
//                   </DndContext>

//                   {/* Add New Field */}
//                   <Box padding="200">
//                     <Card>
//                       <BlockStack gap="400">
//                         <Text as="p" variant="headingMd">Add New Field</Text>

//                         <ButtonGroup>
//                           <Button
//                             pressed={fieldCategory === "standard"}
//                             onClick={() => handleCategoryChange("standard")}
//                           >
//                             Standard Fields
//                           </Button>
//                           <Button
//                             pressed={fieldCategory === "custom"}
//                             onClick={() => handleCategoryChange("custom")}
//                           >
//                             Custom Fields
//                           </Button>
//                         </ButtonGroup>

//                         <InlineStack gap="400" blockAlign="end">
//                           <Box width="70%">
//                             <Select
//                               label="Select field type"
//                               labelHidden
//                               options={
//                                 fieldCategory === "standard"
//                                   ? standardFieldTypes
//                                   : customFieldTypes
//                               }
//                               onChange={(value) => setSelectedFieldType(value)}
//                               value={selectedFieldType}
//                             />
//                           </Box>
//                           <Button
//                             variant="primary"
//                             onClick={addNewField}
//                             disabled={!selectedFieldType}
//                           >
//                             Add Field
//                           </Button>
//                         </InlineStack>
//                       </BlockStack>
//                     </Card>
//                   </Box>
//                 </Card>

//                 {/* Form Settings */}
//                 <Box paddingBlockStart="400">
//                   <Card>
//                     <Box padding="200">
//                       <Text variant="headingXl" as="span">Form Settings</Text>
//                     </Box>
//                     <Card>
//                       <BlockStack gap="400">
//                         <TextField
//                           label="Form Title"
//                           value={selectedForm.settings.formTitle}
//                           onChange={(value: string) => handleFormSettingsChange("formTitle", value)}
//                           autoComplete="off"
//                         />

//                         <TextField
//                           label="Button Text"
//                           value={selectedForm.settings.buttonText}
//                           onChange={(value: string) => handleFormSettingsChange("buttonText", value)}
//                           autoComplete="off"
//                         />

//                         <Box>
//                           <Text as="span" variant="bodyMd" fontWeight="bold">
//                             Primary Color
//                           </Text>
//                           <InlineStack gap="400" blockAlign="center">
//                             <input
//                               type="color"
//                               value={selectedForm.settings.primaryColor}
//                               onChange={(e) =>
//                                 handleFormSettingsChange("primaryColor", e.target.value)
//                               }
//                               style={{
//                                 width: "50px",
//                                 height: "30px",
//                                 borderRadius: "4px",
//                                 border: "1px solid #d1d5db",
//                               }}
//                             />
//                             <Text as="span" variant="bodyMd">
//                               {selectedForm.settings.primaryColor}
//                             </Text>
//                           </InlineStack>
//                         </Box>
//                       </BlockStack>
//                     </Card>
//                   </Card>
//                 </Box>
               
//               </Box>

//               {/* ---------- Live Preview Section (RIGHT SIDE) */}
//             <Box width="50%">
//             <Card>
//               <Box padding="200">
//                 <Text variant="headingXl" as="h4">Live Preview</Text>
//                 <Text as="p" variant="bodyMd" tone="subdued">
//                   See how your form looks to customers.
//                 </Text>
//               </Box>

//               <Scrollable shadow style={{ maxHeight: "700px", overflowY: "auto" }}>
//                 <Box padding="200">
//                   <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
//                     {selectedForm.fields.map((field: any) => {
                      
//                       // 1. Form Title Field
//                       if (field.subtitle === "Form-Title") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{
//                               textAlign: "center",
//                               backgroundColor: field.bgColor,
//                               color: field.textColor,
//                               padding: "20px",
//                               borderRadius: "8px",
//                               border: `1px solid ${field.borderColor}`,
//                               marginBottom: "15px"
//                             }}>
//                               <h2 style={{ margin: 0, fontSize: field.fontSize || "24px" }}>
//                                 {field.titleText || "Order Now - Cash on Delivery"}
//                               </h2>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 2. Product Section
//                       if (field.subtitle === "product") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: "15px",
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               padding: "15px",
//                               borderRadius: "8px",
//                               marginBottom: "15px"
//                             }}>
//                               <img src="https://placedog.net/80/80" alt="Product" style={{ borderRadius: "6px" }} />
//                               <div style={{ flex: 1 }}>
//                                 <h4 style={{ margin: "0 0 5px 0" }}>{field.productName}</h4>
//                                 <p style={{ margin: "0 0 10px 0" }}>
//                                   <span style={{ color: "#008060", fontWeight: "bold" }}>{field.price}</span>{" "}
//                                   <span style={{ textDecoration: "line-through", opacity: 0.7 }}>{field.originalPrice}</span>
//                                 </p>
//                                 <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                                   <button onClick={() => changeQuantity(field.id, -1)} style={quantityButtonStyle}>-</button>
//                                   <span style={{ fontWeight: "bold" }}>{field.quantity}</span>
//                                   <button onClick={() => changeQuantity(field.id, 1)} style={quantityButtonStyle}>+</button>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 3. Quantity Offer
//                       if (field.subtitle === "Quantity Offer") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               padding: "15px",
//                               borderRadius: "8px",
//                               textAlign: "center",
//                               fontWeight: "bold",
//                               marginBottom: "15px"
//                             }}>
//                               <p style={{ margin: 0 }}>{field.offerText || "Buy 2+ items and save 15%!"}</p>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 4. Free Gift
//                       if (field.subtitle === "Free Gift") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               padding: "15px",
//                               borderRadius: "8px",
//                               textAlign: "center",
//                               marginBottom: "15px"
//                             }}>
//                               <h4 style={{ margin: "0 0 5px 0" }}>{field.giftName || "Free Gift: Carrying Case"}</h4>
//                               <p style={{ margin: 0 }}>{field.giftDescription || "With any purchase"}</p>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 5. Standard Input Fields (text, email, phone, textarea, number, date)
//                       if (["text", "email", "phone", "textarea", "number", "date"].includes(field.subtitle)) {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{ marginBottom: "15px" }}>
//                               <label style={{ 
//                                 color: field.textColor, 
//                                 display: "block", 
//                                 marginBottom: "5px",
//                                 fontWeight: "bold"
//                               }}>
//                                 {field.title} {field.required && "*"}
//                               </label>
//                               {field.subtitle === "textarea" ? (
//                                 <textarea
//                                   placeholder={field.placeholder}
//                                   required={field.required}
//                                   style={{
//                                     width: "100%",
//                                     backgroundColor: field.bgColor,
//                                     border: `1px solid ${field.borderColor}`,
//                                     color: field.textColor,
//                                     borderRadius: "6px",
//                                     padding: "10px",
//                                     minHeight: "80px",
//                                     resize: "vertical",
//                                   }}
//                                 />
//                               ) : (
//                                 <input
//                                   type={getInputType(field.subtitle)}
//                                   placeholder={field.placeholder}
//                                   required={field.required}
//                                   style={{
//                                     width: "100%",
//                                     backgroundColor: field.bgColor,
//                                     border: `1px solid ${field.borderColor}`,
//                                     color: field.textColor,
//                                     borderRadius: "6px",
//                                     padding: "10px",
//                                   }}
//                                 />
//                               )}
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 6. Dropdown Field
//                       if (field.subtitle === "dropdown") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{ marginBottom: "15px" }}>
//                               <label style={{ 
//                                 color: field.textColor, 
//                                 display: "block", 
//                                 marginBottom: "5px",
//                                 fontWeight: "bold"
//                               }}>
//                                 {field.title} {field.required && "*"}
//                               </label>
//                               <select
//                                 required={field.required}
//                                 style={{
//                                   width: "100%",
//                                   backgroundColor: field.bgColor,
//                                   border: `1px solid ${field.borderColor}`,
//                                   color: field.textColor,
//                                   borderRadius: "6px",
//                                   padding: "10px",
//                                 }}
//                               >
//                                 <option value="">Select an option</option>
//                                 <option value="option1">Option 1</option>
//                                 <option value="option2">Option 2</option>
//                                 <option value="option3">Option 3</option>
//                               </select>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 7. Country/State/City Fields
//                       if (["country", "state", "city"].includes(field.subtitle)) {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{ marginBottom: "15px" }}>
//                               <label style={{ 
//                                 color: field.textColor, 
//                                 display: "block", 
//                                 marginBottom: "5px",
//                                 fontWeight: "bold"
//                               }}>
//                                 {field.title} {field.required && "*"}
//                               </label>
//                               <input
//                                 type="text"
//                                 placeholder={`Enter your ${field.subtitle}`}
//                                 required={field.required}
//                                 style={{
//                                   width: "100%",
//                                   backgroundColor: field.bgColor,
//                                   border: `1px solid ${field.borderColor}`,
//                                   color: field.textColor,
//                                   borderRadius: "6px",
//                                   padding: "10px",
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 8. WhatsApp Button
//                       if (field.subtitle === "WhatsApp Button") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <button
//                               style={{
//                                 width: "100%",
//                                 backgroundColor: "#25D366",
//                                 border: `1px solid ${field.borderColor}`,
//                                 color: "#ffffff",
//                                 borderRadius: "8px",
//                                 padding: "12px",
//                                 fontWeight: "bold",
//                                 cursor: "pointer",
//                                 marginBottom: "15px",
//                                 display: "flex",
//                                 alignItems: "center",
//                                 justifyContent: "center",
//                                 gap: "10px"
//                               }}
//                             >
//                               <FaWhatsapp size={20} />
//                               {field.title || "Contact via WhatsApp"}
//                             </button>
//                           </div>
//                         );
//                       }

//                       // 9. Text/HTML Field
//                       if (field.subtitle === "Text/HTML Field") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div
//                               style={{
//                                 width: "100%",
//                                 backgroundColor: field.bgColor,
//                                 border: `1px solid ${field.borderColor}`,
//                                 color: field.textColor,
//                                 borderRadius: "8px",
//                                 padding: "15px",
//                                 marginBottom: "15px",
//                               }}
//                               dangerouslySetInnerHTML={{
//                                 __html: field.html || "<p>Custom text content</p>",
//                               }}
//                             />
//                           </div>
//                         );
//                       }

//                       // 10. Image Field
//                       if (field.subtitle === "Image Field") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div
//                               style={{
//                                 width: "100%",
//                                 backgroundColor: field.bgColor,
//                                 border: `1px solid ${field.borderColor}`,
//                                 borderRadius: "8px",
//                                 padding: "15px",
//                                 marginBottom: "15px",
//                                 textAlign: "center",
//                               }}
//                             >
//                               <img
//                                 src={field.imageUrl || "https://via.placeholder.com/300x150"}
//                                 alt="Custom"
//                                 style={{ 
//                                   maxWidth: "100%", 
//                                   borderRadius: "6px",
//                                   height: "auto"
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 11. Order Summary
//                       if (field.subtitle === "order Summary") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div
//                               style={{
//                                 width: "100%",
//                                 backgroundColor: field.bgColor,
//                                 border: `1px solid ${field.borderColor}`,
//                                 color: field.textColor,
//                                 borderRadius: "8px",
//                                 padding: "15px",
//                                 marginBottom: "15px",
//                               }}
//                             >
//                               <h4 style={{ margin: "0 0 10px 0" }}>Order Summary</h4>
//                               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
//                                 <span>Subtotal:</span>
//                                 <span>$89.99</span>
//                               </div>
//                               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
//                                 <span>Shipping:</span>
//                                 <span>$5.00</span>
//                               </div>
//                               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
//                                 <span>Discount:</span>
//                                 <span style={{ color: "#008060" }}>-$13.50</span>
//                               </div>
//                               <hr style={{ margin: "10px 0", border: "none", borderTop: "1px solid #ddd" }} />
//                               <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
//                                 <span>Total:</span>
//                                 <span>$81.49</span>
//                               </div>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 12. Submit Button
//                       // Submit Button Field Preview with Animations
//                         if (field.subtitle === "Submit Button") {
//                           return (
//                             <div key={field.id} style={getWidthStyle(field.width)}>
//                               <button
//                                 style={{
//                                   background: field.gradient === "none" ? field.bgColor : field.gradient,
//                                   width: "100%",
//                                   borderRadius: "8px",
//                                   height: "45px",
//                                   color: field.textColor,
//                                   fontWeight: "bold",
//                                   cursor: "pointer",
//                                   border: "none",
//                                   fontSize: "16px",
//                                   marginBottom: "15px",
//                                   ...getAnimationStyle(field.animation || "none"),
//                                 }}
//                                 onClick={() => alert("Order Placed!")}
//                               >
//                                 {field.buttonText || "Submit Order"}
//                               </button>
//                             </div>
//                           );
//                         }

//                       // 13. Input Field (Custom)
//                       if (field.subtitle === "Input Field") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{ marginBottom: "15px" }}>
//                               <label style={{ 
//                                 color: field.textColor, 
//                                 display: "block", 
//                                 marginBottom: "5px",
//                                 fontWeight: "bold"
//                               }}>
//                                 {field.title} {field.required && "*"}
//                               </label>
//                               <input
//                                 type="text"
//                                 placeholder={field.placeholder}
//                                 required={field.required}
//                                 style={{
//                                   width: "100%",
//                                   backgroundColor: field.bgColor,
//                                   border: `1px solid ${field.borderColor}`,
//                                   color: field.textColor,
//                                   borderRadius: "6px",
//                                   padding: "10px",
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         );
//                       }

//                       // Default case for any unhandled field types
//                       return (
//                         <div key={field.id} style={getWidthStyle(field.width)}>
//                           <div style={{
//                             backgroundColor: field.bgColor,
//                             border: `1px solid ${field.borderColor}`,
//                             color: field.textColor,
//                             padding: "15px",
//                             borderRadius: "8px",
//                             marginBottom: "15px",
//                             textAlign: "center"
//                           }}>
//                             <strong>{field.title}</strong>
//                             <p style={{ margin: "5px 0 0 0", opacity: 0.7 }}>{field.subtitle}</p>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </Box>
//               </Scrollable>
//             </Card>
//           </Box>
//           </InlineStack>
//         </Box>

//                 {/* Save Bar */}
//                 {saveBarVisible && (
//                   <SaveBar
//                     open={saveBarVisible}
//                     content="Unsaved changes"
//                     saveAction={{ content: "Save changes", onAction: handleSave }}
//                     discardAction={{ content: "Discard changes", onAction: handleDiscard }}
//                   />
//                 )}
              
//     </Page>
//   )
// }

















































// this is an updated version of code where updation is done in the Database
// // app/routes/app.form.tsx
// import React, { useState,useEffect } from "react";
// import {
//   Card,
//   Text,
//   Button,
//   ButtonGroup,
//   Select,
//   Box,
//   InlineStack,
//   BlockStack,
//   Icon,
//   Page,
//   TextField,
//   Scrollable,
//   Banner,
// } from "@shopify/polaris";

// import {
//   PlusIcon,
//   DuplicateIcon,
//   DragHandleIcon,
//   DeleteIcon,
//   SettingsIcon,
//   TextTitleIcon,
//   ImagesIcon,
//   ReceiptDollarFilledIcon,
//   EmailIcon,
//   PhoneIcon,
//   LocationIcon,
//   ViewIcon,
//   SaveIcon,
// } from "@shopify/polaris-icons";
// import { FaWhatsapp } from "react-icons/fa";
// import { SaveBar, TitleBar } from "@shopify/app-bridge-react";
// import { useFetcher } from "@remix-run/react";

// import type {
//   DragEndEvent} from "@dnd-kit/core";
// import {
//   DndContext,
//   closestCenter,
//   KeyboardSensor,
//   PointerSensor,
//   useSensor,
//   useSensors
// } from "@dnd-kit/core";

// import {
//   arrayMove,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   useSortable,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";

// import { json } from "@remix-run/node";
// import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
// import prisma from "~/db.server";

// // ----------------------------
// // BACKEND ACTION FUNCTION - Form save karne ke liye
// // ----------------------------
// export async function action({ request }: ActionFunctionArgs) {
//   try {
//     const payload = await request.json();
//     console.log("📩 Payload received:", payload);

//     const { formId, formName, buttonText, primaryColor, fields, sessionId } = payload;

//     if (!formName || !Array.isArray(fields)) {
//       return json({ success: false, error: "Invalid payload" }, { status: 400 });
//     }

//     // 1️⃣ Fetch session
//     let session;
//     if (sessionId) {
//       session = await prisma.session.findUnique({ where: { id: sessionId } });
//     } else {
//       const shop = request.headers.get("x-shopify-shop-domain");
//       if (!shop) return json({ success: false, error: "Shop not found" }, { status: 401 });
//       session = await prisma.session.findFirst({
//         where: { shop },
//         orderBy: { expires: "desc" },
//       });
//     }

//     if (!session) return json({ success: false, error: "No session found" }, { status: 401 });

//     let savedForm;

//     // 2️⃣ FIXED: Better formId handling
//     if (formId && formId !== null && formId !== -1) {
//       const numericId = Number(formId);
      
//       if (!isNaN(numericId)) {
//         console.log("🔄 Attempting to update form with id:", numericId);
        
//         // First check if form exists
//         const existingForm = await prisma.form.findUnique({
//           where: { id: numericId }
//         });

//         if (existingForm) {
//           // UPDATE existing form
//           savedForm = await prisma.form.update({
//             where: { id: numericId },
//             data: {
//               name: formName,
//               buttonText,
//               primaryColor,
//               fields,
//               updatedAt: new Date(),
//             },
//           });
//           console.log("✅ Form updated successfully:", savedForm);
//         } else {
//           console.log("📝 Form not found, creating new one");
//           // CREATE new form if doesn't exist
//           savedForm = await prisma.form.create({
//             data: {
//               name: formName,
//               buttonText,
//               primaryColor,
//               sessionId: session.id,
//               fields,
//             },
//           });
//         }
//       } else {
//         console.log("🆕 Creating new form (invalid formId)");
//         savedForm = await prisma.form.create({
//           data: {
//             name: formName,
//             buttonText,
//             primaryColor,
//             sessionId: session.id,
//             fields,
//           },
//         });
//       }
//     } else {
//       console.log("🆕 Creating new form (no formId)");
//       savedForm = await prisma.form.create({
//         data: {
//           name: formName,
//           buttonText,
//           primaryColor,
//           sessionId: session.id,
//           fields,
//         },
//       });
//     }

//     return json({ success: true, form: savedForm });
//   } catch (error) {
//     console.error("❌ Error saving form:", error);
//     return json({ success: false, error: "Database error" }, { status: 500 });
//   }
// }






// // ----------------------------
// // LOADER FUNCTION - Existing forms load karne ke liye
// // ----------------------------
// export async function loader({ request }: LoaderFunctionArgs) {
//   try {
//     const shop = request.headers.get("x-shopify-shop-domain");
//     if (!shop) {
//       return json({ success: false, error: "Shop not found" }, { status: 401 });
//     }

//     const session = await prisma.session.findFirst({
//       where: { shop },
//       orderBy: { expires: "desc" },
//     });

//     if (!session) {
//       return json({ success: false, error: "No session found" }, { status: 401 });
//     }

//     const forms = await prisma.form.findMany({
//       where: { sessionId: session.id },
//       orderBy: { createdAt: "desc" },
//     });

//     // FIX: Ensure forms have proper IDs
//     const formsWithProperIds = forms.map(form => ({
//       ...form,
//       id: Number(form.id) // Ensure ID is number
//     }));

//     return json({ success: true, forms: formsWithProperIds });
//   } catch (error) {
//     console.error("❌ Error loading forms:", error);
//     return json({ success: false, error: "Database error" }, { status: 500 });
//   }
// }

// // ---------- SortableItem Component ----------

// function SortableItem({
//   field,
//   onDelete,
//   onToggleSettings,
//   onUpdateField,
//   activeSettingsId,
// }: {
//   field: any;
//   onDelete: (id: number) => void;
//   onToggleSettings: (id: number) => void;
//   onUpdateField: (id: number, key: string, value: any) => void;
//   activeSettingsId: number | null;
// }) {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//     isDragging,
//   } = useSortable({ id: field.id });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity: isDragging ? 0.5 : 1,
//   };

//   const colorPickerStyle = {
//     width: "50px",
//     height: "20px",
//     borderRadius: "4px",
//     border: "1px solid #d1d5db",
//     cursor: "pointer",
//     padding: "0",
//     margin: "0",
//     verticalAlign: "middle",
//   };

//   return (
//     <div ref={setNodeRef} style={style}>
//       <Card padding="300">
//         <InlineStack align="space-between" blockAlign="center">
//           <InlineStack gap="500" blockAlign="center">
//             <div
//               {...attributes}
//               {...listeners}
//               style={{ cursor: isDragging ? "grabbing" : "grab" }}
//             >
//               <Icon source={DragHandleIcon} tone="subdued" />
//             </div>
//             <Icon source={field.icon} tone="primary" />
//             <BlockStack>
//               <Text as="p" variant="headingMd">{field.title}</Text>
//               <Text as="p" variant="bodySm" tone="subdued">{field.subtitle}</Text>
//             </BlockStack>
//           </InlineStack>
//           <InlineStack gap="400">
//             <Button
//               variant="plain"
//               icon={SettingsIcon}
//               onClick={() => onToggleSettings(field.id)}
//             />
//             <Button
//               variant="plain"
//               icon={DeleteIcon}
//               onClick={() => onDelete(field.id)}
//             />
//           </InlineStack>
//         </InlineStack>
//       </Card>

//       {activeSettingsId === field.id && (
//         <Card>
//           <BlockStack gap="300">
//             {/* Field title ke liye input */}
//             <input
//               value={field.title}
//               onChange={(e) => onUpdateField(field.id, "title", e.target.value)}
//               placeholder="Field Label"
//               style={{
//                 padding: "8px",
//                 borderRadius: "6px",
//                 border: "1px solid #ccc",
//                 width: "100%",
//                 height: "40px",
//               }}
//             />

//             {/* Field placeholder ke liye input */}
//             <input
//               value={field.placeholder}
//               onChange={(e) => onUpdateField(field.id, "placeholder", e.target.value)}
//               placeholder="Placeholder"
//               style={{
//                 padding: "8px",
//                 borderRadius: "6px",
//                 border: "1px solid #ccc",
//                 width: "100%",
//                 height: "40px",
//               }}
//             />

//             {/* Field width aur required settings */}
//             <InlineStack gap="200" blockAlign="center" wrap={false}>
//               <Box width="50%">
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Width</Text>
//                 <select
//                   value={field.width}
//                   onChange={(e) => onUpdateField(field.id, "width", e.target.value)}
//                   style={{
//                     width: "100%",
//                     padding: "8px",
//                     borderRadius: "6px",
//                     border: "1px solid #ccc",
//                     height: "40px",
//                   }}
//                 >
//                   <option value="full">Full Width</option>
//                   <option value="half">Half Width</option>
//                   <option value="third">Third Width</option>
//                 </select>
//               </Box>
//               <Box width="50%">
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Required</Text>
//                 <select
//                   value={field.required ? "required" : "optional"}
//                   onChange={(e) => onUpdateField(field.id, "required", e.target.value === "required")}
//                   style={{
//                     width: "100%",
//                     padding: "8px",
//                     borderRadius: "6px",
//                     border: "1px solid #ccc",
//                     height: "40px",
//                   }}
//                 >
//                   <option value="required">Yes</option>
//                   <option value="optional">No</option>
//                 </select>
//               </Box>
//             </InlineStack>

//             {/* Font size for Form Title */}
//             {field.subtitle === "Form-Title" && (
//               <Box>
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Font Size</Text>
//                 <select
//                   value={field.fontSize || "24px"}
//                   onChange={(e) => onUpdateField(field.id, "fontSize", e.target.value)}
//                   style={{
//                     width: "100%",
//                     padding: "8px",
//                     borderRadius: "6px",
//                     border: "1px solid #ccc",
//                     height: "40px",
//                   }}
//                 >
//                   <option value="16px">Small</option>
//                   <option value="20px">Medium</option>
//                   <option value="24px">Large</option>
//                   <option value="28px">Extra Large</option>
//                   <option value="32px">XXL</option>
//                 </select>
//               </Box>
//             )}

//             {/* Offer text for Quantity Offer */}
//             {field.subtitle === "Quantity Offer" && (
//               <Box>
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Offer Text</Text>
//                 <input
//                   value={field.offerText || ""}
//                   onChange={(e) => onUpdateField(field.id, "offerText", e.target.value)}
//                   placeholder="Enter offer text"
//                   style={{
//                     width: "100%",
//                     padding: "8px",
//                     borderRadius: "6px",
//                     border: "1px solid #ccc",
//                     height: "40px",
//                   }}
//                 />
//               </Box>
//             )}

//             {/* Gift details for Free Gift */}
//             {field.subtitle === "Free Gift" && (
//               <BlockStack gap="200">
//                 <Box>
//                   <Text as="span" variant="bodyMd" fontWeight="bold">Gift Name</Text>
//                   <input
//                     value={field.giftName || ""}
//                     onChange={(e) => onUpdateField(field.id, "giftName", e.target.value)}
//                     placeholder="Enter gift name"
//                     style={{
//                       width: "100%",
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   />
//                 </Box>
//                 <Box>
//                   <Text as="span" variant="bodyMd" fontWeight="bold">Gift Description</Text>
//                   <input
//                     value={field.giftDescription || ""}
//                     onChange={(e) => onUpdateField(field.id, "giftDescription", e.target.value)}
//                     placeholder="Enter gift description"
//                     style={{
//                       width: "100%",
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   />
//                 </Box>
//               </BlockStack>
//             )}

//             {/* Field styling options - background, border aur text color */}
//             <BlockStack gap="300">
//               <Text as="span" variant="bodyMd" fontWeight="bold">Field Styling</Text>

//               <InlineStack gap="200" blockAlign="center" wrap={false}>
//                 {/* For Submit Button, remove border color option */}
//                 {field.subtitle === "Submit Button"
//                   ? ["bgColor", "textColor"].map((colorKey) => (
//                       <BlockStack key={colorKey} gap="100">
//                         <Text as="span" variant="bodySm" fontWeight="bold">
//                           {colorKey === "bgColor" ? "Background" : "Text"}
//                         </Text>
//                         <InlineStack gap="200" blockAlign="center">
//                           <input
//                             type="color"
//                             value={field[colorKey as keyof typeof field] as string}
//                             onChange={(e) => onUpdateField(field.id, colorKey, e.target.value)}
//                             style={colorPickerStyle}
//                           />
//                           <Text as="span" variant="bodySm">
//                             {field[colorKey as keyof typeof field] as string}
//                           </Text>
//                         </InlineStack>
//                       </BlockStack>
//                     ))
//                   : ["bgColor", "borderColor", "textColor"].map((colorKey) => (
//                       <BlockStack key={colorKey} gap="100">
//                         <Text as="span" variant="bodySm" fontWeight="bold">
//                           {colorKey === "bgColor" ? "Background" : colorKey === "borderColor" ? "Border" : "Text"}
//                         </Text>
//                         <InlineStack gap="200" blockAlign="center">
//                           <input
//                             type="color"
//                             value={field[colorKey as keyof typeof field] as string}
//                             onChange={(e) => onUpdateField(field.id, colorKey, e.target.value)}
//                             style={colorPickerStyle}
//                           />
//                           <Text as="span" variant="bodySm">
//                             {field[colorKey as keyof typeof field] as string}
//                           </Text>
//                         </InlineStack>
//                       </BlockStack>
//                     ))}
//               </InlineStack>
//             </BlockStack>

//             {/* ✅ ANIMATIONS SECTION - Sirf Submit Button ke liye */}
//             {field.subtitle === "Submit Button" && (
//               <BlockStack gap="300">
//                 <Text as="span" variant="bodyMd" fontWeight="bold">Background Gradient</Text>

//                 <BlockStack gap="100">
//                   <Text as="span" variant="bodySm" fontWeight="bold">Gradient</Text>
//                   <select
//                     value={field.gradient || "none"}
//                     onChange={(e) => onUpdateField(field.id, "gradient", e.target.value)}
//                     style={{
//                       width: "100%",
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   >
//                     <option value="none">No Gradient</option>
//                     <option value="linear-gradient(to right, #ff7e5f, #feb47b)">Sunset</option>
//                     <option value="linear-gradient(to right, #4facfe, #00f2fe)">Ocean</option>
//                     <option value="linear-gradient(to right, #43e97b, #38f9d7)">Emerald</option>
//                     <option value="linear-gradient(to right, #fa709a, #fee140)">Sunflower</option>
//                     <option value="linear-gradient(to right, #a8edea, #fed6e3)">Pastel</option>
//                     <option value="linear-gradient(to right, #ff9a9e, #fad0c4)">Pink</option>
//                     <option value="linear-gradient(to right, #ffecd2, #fcb69f)">Peach</option>
//                     <option value="linear-gradient(to right, #a18cd1, #fbc2eb)">Purple</option>
//                     <option value="linear-gradient(to right, #84fab0, #8fd3f4)">Aqua</option>
//                   </select>
//                 </BlockStack>

//                 {/* Animation settings for Submit Button */}
//                 <BlockStack gap="100">
//                   <Text as="span" variant="bodyMd" fontWeight="bold">Button Animation</Text>
//                   <select
//                     value={field.animation || "none"}
//                     onChange={(e) => onUpdateField(field.id, "animation", e.target.value)}
//                     style={{
//                       width: "100%",
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   >
//                     <option value="none">No Animation</option>
//                     <option value="vibrate-left-right">Vibrate Left-Right</option>
//                     <option value="vibrate-top-bottom">Vibrate Top-Bottom</option>
//                     <option value="pulse">Pulse</option>
//                     <option value="bounce">Bounce</option>
//                     <option value="shake">Shake</option>
//                     <option value="flash">Flash</option>
//                   </select>
//                 </BlockStack>
//               </BlockStack>
//             )}
//           </BlockStack>
//         </Card>
//       )}
//     </div>
//   );
// }

// // ---------- MAIN FORM BUILDER COMPONENT ----------
// export default function FormBuilder() {
//  // const shopify = useAppBridge();
  
//   // MAIN FORM BUILDER COMPONENT ke andar - useState ke baad
//   const fetcher = useFetcher<typeof loader>();

// // Loader data fetch karne ke liye - useEffect mein
// // Load forms from backend on component mount
// // Forms state



//   // Forms state
//   const [forms, setForms] = useState<any[]>([
//     {
//       id: 0,
//       name: "Default COD Form",
//       fields: [
//         {
//           id: 1,
//           title: "Form Title",
//           subtitle: "Form-Title",
//           icon: TextTitleIcon,
//           required: false,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "",
//           titleText: "Order Now - Cash on Delivery",
//           subtitleText: "",
//           fontSize: "24px",
//         },
//         {
//           id: 2,
//           title: "Product Section",
//           subtitle: "product",
//           icon: ImagesIcon,
//           required: false,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "",
//           productName: "Premium Wireless Headphones",
//           price: "$89.99",
//           originalPrice: "$129.99",
//           quantity: 1,
//         },
//         {
//           id: 3,
//           title: "Quantity Offer",
//           subtitle: "Quantity Offer",
//           icon: ReceiptDollarFilledIcon,
//           required: false,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "",
//           offerText: "Buy 2+ items and save 15%!",
//         },
//         {
//           id: 4,
//           title: "Free Gift",
//           subtitle: "Free Gift",
//           icon: ImagesIcon,
//           required: false,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "",
//           giftName: "Free Gift: Carrying Case",
//           giftDescription: "With any purchase",
//         },
//         {
//           id: 5,
//           title: "Full Name",
//           subtitle: "text",
//           icon: TextTitleIcon,
//           required: true,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "Enter your name",
//         },
//         {
//           id: 6,
//           title: "Email Address",
//           subtitle: "email",
//           icon: EmailIcon,
//           required: true,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "Enter your email",
//         },
//         {
//           id: 7,
//           title: "Phone Number",
//           subtitle: "phone",
//           icon: PhoneIcon,
//           required: true,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "Enter your phone",
//         },
//         {
//           id: 8,
//           title: "Delivery Address",
//           subtitle: "textarea",
//           icon: LocationIcon,
//           required: true,
//           width: "full",
//           bgColor: "#ffffff",
//           borderColor: "#000000",
//           textColor: "#000000",
//           placeholder: "Enter delivery address",
//         },
//         // Submit Button field ko update karo forms state mein
//         {
//           id: 9,
//           title: "Submit Button",
//           subtitle: "Submit Button",
//           icon: SaveIcon,
//           required: false,
//           width: "full",
//           bgColor: "#008060",
//           textColor: "#ffffff",
//           buttonText: "Place Order",
//           gradient: "none", // ✅ Added
//           animation: "none", // ✅ Added
//         }
//       ],
//       settings: {
//         formTitle: "Order Now - Cash on Delivery",
//         buttonText: "Place Order",
//         primaryColor: "#008060",
//       },
//     },
//   ]);

//   // State variables
//   const [selectedFormId, setSelectedFormId] = useState(0);
//   const [activeSettingsId, setActiveSettingsId] = useState<number | null>(null);
//   const [newFormName, setNewFormName] = useState("");
//   const [showNewForm, setShowNewForm] = useState(false);
//   const [selectedFieldType, setSelectedFieldType] = useState("");
//   const [fieldCategory, setFieldCategory] = useState<"standard" | "custom">("standard");
//   const [saveBarVisible, setSaveBarVisible] = useState(false);
//   const [showBanner, setShowBanner] = useState(false);
//   const [bannerStatus, setBannerStatus] = useState<"success" | "critical">("success");
//   const [bannerMessage, setBannerMessage] = useState("");


//   // ✅ YE PEHLE SE HAI - Load forms from backend
// useEffect(() => {
//   if (fetcher.state === "idle" && !fetcher.data) {
//     fetcher.load("/app/forms");
//   }
// }, [fetcher]);

// // ✅ YE PEHLE SE HAI - Update forms when loaded  
// useEffect(() => {
//   if (fetcher.data) {
//     const data = fetcher.data as any;
//     if (data.success && data.forms && Array.isArray(data.forms)) {
//       setForms(data.forms);
//       if (data.forms.length > 0 && selectedFormId === -1) {
//         setSelectedFormId(data.forms[0].id);
//       }
//     }
//   }
// }, [fetcher.data, selectedFormId]);

// // ✅ ✅ ✅ YAHAN PAR NAYA USE EFFECT ADD KARO - Save Response Handler
// // ✅ Save response handler - YEH PAKKA KAAM KAREGA
// // ✅ Fixed Save Response Handler - with all dependencies
// useEffect(() => {
//   if (fetcher.state === "idle" && fetcher.data) {
//     console.log("📥 Backend response received:", fetcher.data);
    
//     const data = fetcher.data as any;
    
//     if (data.success) {
//       console.log("✅ Save successful:", data.form);
      
//       setSaveBarVisible(false);
//       setBannerStatus("success");
//       setBannerMessage("Form saved successfully!");
//       setShowBanner(true);
      
//       // ✅ Update local state with saved form data
//       if (data.form) {
//         setForms(prevForms => {
//           const newForms = [...prevForms];
//           const existingIndex = newForms.findIndex(f => f.id === data.form.id);
          
//           if (existingIndex !== -1) {
//             console.log("🔄 Updating existing form in local state");
//             newForms[existingIndex] = data.form;
//           } else {
//             console.log("🆕 Adding new form to local state");
//             newForms.push(data.form);
//           }
          
//           return newForms;
//         });

//         // ✅ Update selected form ID if it's a new form
//         // Yeh setSelectedFormId callback mein karo taki selectedFormId dependency na ho
//         setSelectedFormId(prevId => {
//           if (!prevId || prevId === -1) {
//             return data.form.id;
//           }
//           return prevId;
//         });
//       }
//     } else {
//       console.log("❌ Save failed:", data.error);
//       setBannerStatus("critical");
//       setBannerMessage(data.error || "Error saving form. Please try again.");
//       setShowBanner(true);
//     }
//   }
// }, [fetcher.state, fetcher.data]); // ✅ Now selectedFormId removed from dependencies



//   const selectedFormIndex = forms.findIndex((f) => f.id === selectedFormId);
//   // 2. ✅ ✅ ✅ YAHAN PAR NAYA CODE ADD KARO - Fix selectedForm Object Structure
//     const selectedForm = selectedFormIndex !== -1 ? forms[selectedFormIndex] : { 
//       id: -1,
//       name: "No Form Selected",
//       fields: [], 
//       settings: {
//         formTitle: "No Form Selected",
//         buttonText: "Submit",
//         primaryColor: "#000000"
//       }
//     };

//     // 3. ✅ Agar database se aaye form mein settings nahi hai, toh default settings add karo
//     if (selectedFormIndex !== -1 && !selectedForm.settings) {
//       selectedForm.settings = {
//         formTitle: selectedForm.name || "Untitled Form",
//         buttonText: "Submit",
//         primaryColor: "#000000"
//       };
//     }

//   // Field types
//   const standardFieldTypes = [
//     { label: "Text Input", value: "text" },
//     { label: "Email", value: "email" },
//     { label: "Phone", value: "phone" },
//     { label: "Textarea", value: "textarea" },
//     { label: "Number", value: "number" },
//     { label: "Date", value: "date" },
//     { label: "Dropdown", value: "dropdown" },
//     { label: "Country List", value: "country" },
//     { label: "State/Province", value: "state" },
//     { label: "City", value: "city" },
//     { label: "Form Title", value: "Form-Title" },
//     { label: "Product Section", value: "product" },
//     { label: "Quantity Offer", value: "Quantity Offer" },
//     { label: "Free Gift", value: "Free Gift" },
//     { label: "Submit Button", value: "Submit Button" },
//   ];

//   const customFieldTypes = [
//     { label: "WhatsApp Button", value: "WhatsApp Button" },
//     { label: "Text/HTML Field", value: "Text/HTML Field" },
//     { label: "Image Field", value: "Image Field" },
//     { label: "Input Field", value: "Input Field" },
//     { label: "order summary", value: "order Summary" },
//   ];

//   // DnD sensors
//   const sensors = useSensors(
//     useSensor(PointerSensor),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     }),
//   );

//   // Handlers
//   const handleCategoryChange = (category: "standard" | "custom") => {
//     setFieldCategory(category);
//     const firstOption = category === "standard" ? standardFieldTypes[0].value : customFieldTypes[0].value;
//     setSelectedFieldType(firstOption);
//   };

//   const handleDragEnd = (event: DragEndEvent) => {
//     const { active, over } = event;
//     if (!over) return;
//     if (active.id !== over.id) {
//       const newFields = arrayMove(
//         selectedForm.fields,
//         selectedForm.fields.findIndex((f: any) => f.id === active.id),
//         selectedForm.fields.findIndex((f: any) => f.id === over.id),
//       );

//       const updatedForms = [...forms];
//       updatedForms[selectedFormIndex].fields = newFields;
//       setForms(updatedForms);
//       setSaveBarVisible(true);
//     }
//   };

//   const handleDelete = (id: number) => {
//     const updatedForms = [...forms];
//     updatedForms[selectedFormIndex].fields = updatedForms[selectedFormIndex].fields.filter((f: any) => f.id !== id);
//     setForms(updatedForms);
//     setSaveBarVisible(true);
//   };

//   const handleToggleSettings = (id: number) => {
//     setActiveSettingsId((prev) => (prev === id ? null : id));
//   };

//   const handleUpdateField = (id: number, key: string, value: any) => {
//     const updatedForms = [...forms];
//     updatedForms[selectedFormIndex].fields = updatedForms[selectedFormIndex].fields.map((f: any) =>
//       f.id === id ? { ...f, [key]: value } : f
//     );
//     setForms(updatedForms);
//     setSaveBarVisible(true);
//   };

//   const addNewField = () => {
//     if (!selectedFieldType) return;
//     const newId = Date.now();
//     let newField: any;

//     if (fieldCategory === "standard") {
//       switch (selectedFieldType) {
//         case "text":
//         case "email":
//         case "phone":
//         case "textarea":
//         case "number":
//         case "date":
//         case "dropdown":
//         case "country":
//         case "state":
//         case "city":
//           newField = {
//             id: newId,
//             title: selectedFieldType.charAt(0).toUpperCase() + selectedFieldType.slice(1),
//             subtitle: selectedFieldType,
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: `Enter your ${selectedFieldType}`,
//           };
//           break;
//         case "Form-Title":
//           newField = {
//             id: newId,
//             title: "Form Title",
//             subtitle: "Form-Title",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             titleText: "Order Now - Cash on Delivery",
//             subtitleText: "",
//             fontSize: "24px",
//           };
//           break;
//         case "product":
//           newField = {
//             id: newId,
//             title: "Product Section",
//             subtitle: "product",
//             icon: ImagesIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             productName: "Premium Wireless Headphones",
//             price: "$89.99",
//             originalPrice: "$129.99",
//             quantity: 1,
//           };
//           break;
//         case "Quantity Offer":
//           newField = {
//             id: newId,
//             title: "Quantity Offer",
//             subtitle: "Quantity Offer",
//             icon: ReceiptDollarFilledIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             offerText: "Buy 2+ items and save 15%!",
//           };
//           break;
//         case "Free Gift":
//           newField = {
//             id: newId,
//             title: "Free Gift",
//             subtitle: "Free Gift",
//             icon: ImagesIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             giftName: "Free Gift: Carrying Case",
//             giftDescription: "With any purchase",
//           };
//           break;
//         case "Submit Button":
//           newField = {
//             id: newId,
//             title: "Submit Button",
//             subtitle: "Submit Button",
//             icon: SaveIcon,
//             required: false,
//             width: "full",
//             bgColor: "#008060",
//             textColor: "#ffffff",
//             buttonText: "Place Order",
//           };
//           break;
//         default:
//           newField = {
//             id: newId,
//             title: selectedFieldType.charAt(0).toUpperCase() + selectedFieldType.slice(1),
//             subtitle: selectedFieldType,
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: `Enter your ${selectedFieldType}`,
//           };
//       }
//     } else {
//       // Custom fields handling
//       switch (selectedFieldType) {
//         case "WhatsApp Button":
//           newField = {
//             id: newId,
//             title: "WhatsApp Button",
//             subtitle: "WhatsApp Button",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//           };
//           break;
//         case "Text/HTML Field":
//           newField = {
//             id: newId,
//             title: "Text/HTML Field",
//             subtitle: "Text/HTML Field",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             html: "<p>Custom Text/HTML</p>",
//           };
//           break;
//         case "Image Field":
//           newField = {
//             id: newId,
//             title: "Image Field",
//             subtitle: "Image Field",
//             icon: ImagesIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//             imageUrl: "https://via.placeholder.com/300",
//           };
//           break;
//         case "Input Field":
//           newField = {
//             id: newId,
//             title: "Custom Input",
//             subtitle: "Input Field",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "Enter your text here",
//           };
//           break;
//         case "order Summary":
//           newField = {
//             id: newId,
//             title: "Order Summary",
//             subtitle: "order Summary",
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: "",
//           };
//           break;
//         default:
//           newField = {
//             id: newId,
//             title: selectedFieldType.charAt(0).toUpperCase() + selectedFieldType.slice(1),
//             subtitle: selectedFieldType,
//             icon: TextTitleIcon,
//             required: false,
//             width: "full",
//             bgColor: "#ffffff",
//             borderColor: "#000000",
//             textColor: "#000000",
//             placeholder: `Enter your ${selectedFieldType}`,
//           };
//       }
//     }

//     const updatedForms = [...forms];
//     updatedForms[selectedFormIndex].fields.push(newField);
//     setForms(updatedForms);
//     setSelectedFieldType("");
//     setSaveBarVisible(true);
//   };

//   const handleFormSettingsChange = (key: string, value: any) => {
//   const updatedForms = [...forms];
  
//   // ✅ Ensure settings object exists
//   if (!updatedForms[selectedFormIndex].settings) {
//     updatedForms[selectedFormIndex].settings = {
//       formTitle: updatedForms[selectedFormIndex].name || "Untitled Form",
//       buttonText: "Submit",
//       primaryColor: "#000000"
//     };
//   }
  
//   updatedForms[selectedFormIndex].settings[key] = value;

//   if (key === "formTitle") {
//     updatedForms[selectedFormIndex].fields = updatedForms[selectedFormIndex].fields.map((f: any) =>
//       f.subtitle === "Form-Title" ? { ...f, titleText: value } : f
//     );
//   }

//   if (key === "buttonText" || key === "primaryColor") {
//     updatedForms[selectedFormIndex].fields = updatedForms[selectedFormIndex].fields.map((f: any) => {
//       if (f.subtitle === "Submit Button") {
//         return {
//           ...f,
//           buttonText: key === "buttonText" ? value : f.buttonText,
//           bgColor: key === "primaryColor" ? value : f.bgColor,
//         };
//       }
//       return f;
//     });
//   }

//   setForms(updatedForms);
//   setSaveBarVisible(true);
// };

//   const handleAddNewForm = () => {
//   if (!newFormName.trim()) return;
  
//   // ✅ Use timestamp as numeric ID instead of string
//   const newId = Date.now(); // This will be a number
  
//   setForms((prev) => [
//     ...prev,
//     {
//       id: newId, // numeric ID
//       name: newFormName,
//       fields: [],
//       settings: {
//         formTitle: newFormName,
//         buttonText: "Submit",
//         primaryColor: "#000000",
//       },
//     },
//   ]);
  
//   setSelectedFormId(newId); // ✅ Now it's number, no error
//   setNewFormName("");
//   setShowNewForm(false);
//   setSaveBarVisible(true);
// };

//   const handleDuplicateForm = () => {
//   // ✅ Use timestamp as numeric ID
//   const newId = Date.now(); // This will be a number
  
//   // Create deep copy of selected form
//   const copy = JSON.parse(JSON.stringify(selectedForm));
//   copy.id = newId; // numeric ID
//   copy.name = selectedForm.name + " (copy)";
  
//   setForms((prev) => [...prev, copy]);
//   setSelectedFormId(newId); // ✅ Now it's number, no error
//   setSaveBarVisible(true);
// };

//   // REPLACE existing handleDeleteForm function with this:

// const handleDeleteForm = async (id: string | number) => {
//   try {
//     // Convert to number if it's a string
//     const numericId = typeof id === 'string' ? Number(id) : id;
    
//     if (isNaN(numericId)) {
//       console.error("❌ Invalid form ID for deletion:", id);
//       return;
//     }

//     // Backend delete request using fetcher
//     const payload = {
//       action: "delete",
//       formId: numericId // Send as number
//     };

//     fetcher.submit(JSON.stringify(payload), {
//       method: "POST",
//       encType: "application/json",
//     });

//     // Local state update immediately for better UX
//     setForms((prev) => prev.filter((f) => f.id !== numericId));
    
//     // Set to default form if current form is being deleted
//     if (selectedFormId === numericId && forms.length > 0) {
//       const remainingForms = forms.filter((f) => f.id !== numericId);
//       if (remainingForms.length > 0) {
//         setSelectedFormId(remainingForms[0].id);
//       } else {
//         setSelectedFormId(0);
//       }
//     }
    
//     setSaveBarVisible(true);
    
//   } catch (error) {
//     console.error("❌ Error deleting form:", error);
//     setBannerStatus("critical");
//     setBannerMessage("Error deleting form. Please try again.");
//     setShowBanner(true);
//   }
// };
//   // Delete form ke liye new function


//   const changeQuantity = (fieldId: number, delta: number) => {
//     const updatedForms = [...forms];
//     const field = updatedForms[selectedFormIndex].fields.find((f: any) => f.id === fieldId);
//     if (field && typeof field.quantity === "number") {
//       field.quantity = Math.max(0, field.quantity + delta);
//       setForms(updatedForms);
//       setSaveBarVisible(true);
//     }
//   };



//   // ✅ BACKEND INTEGRATION - Save form using Remix action
// const handleSave = async () => {
//   try {
//     console.log("💾 Save button clicked");
//     console.log("📋 Selected Form ID:", selectedFormId);

//     // Check if any form is selected
//     if (selectedFormIndex === -1) {
//       setBannerStatus("critical");
//       setBannerMessage("Please select a form to save.");
//       setShowBanner(true);
//       return;
//     }

//     const selectedForm = forms[selectedFormIndex];
//     console.log("🎯 Form to save:", selectedForm);

//     // ✅ SAFE settings access
//     const settings = selectedForm.settings || {
//       formTitle: selectedForm.name || "Untitled Form",
//       buttonText: "Submit",
//       primaryColor: "#000000"
//     };

//     // Temporary sessionId for testing
//     const sessionId = "offline_usama351.myshopify.com";

//     // 🛠️ FIX: Proper formId handling
//     let formId = null;
    
//     if (selectedForm.id && selectedForm.id !== -1 && selectedForm.id !== 0) {
//       formId = Number(selectedForm.id);
//       console.log("🔄 Will UPDATE form with ID:", formId);
//     } else {
//       console.log("🆕 Will CREATE new form");
//     }

//     const payload = {
//       formId,
//       formName: settings.formTitle, // ✅ SAFE ACCESS
//       buttonText: settings.buttonText, // ✅ SAFE ACCESS  
//       primaryColor: settings.primaryColor, // ✅ SAFE ACCESS
//       fields: selectedForm.fields || [],
//       sessionId,
//     };

//     console.log("📤 Sending payload to backend:", payload);

//     // Use fetcher to call the backend action
//     fetcher.submit(JSON.stringify(payload), {
//       method: "POST",
//       encType: "application/json",
//     });

//     console.log("⏳ Waiting for backend response...");
    
//   } catch (error) {
//     console.error("❌ Error saving form:", error);
//     setBannerStatus("critical");
//     setBannerMessage("Error saving form. Please try again.");
//     setShowBanner(true);
//   }
// };




//   // Save response handle karne ke liye
//     useEffect(() => {
//       if (fetcher.data) {
//         if (fetcher.data.success) {
//           setSaveBarVisible(false);
//           setBannerStatus("success");
//           setBannerMessage("Form saved successfully!");
//           setShowBanner(true);
//         } else {
//           setBannerStatus("critical");
//           setBannerMessage(
//             "error" in fetcher.data
//               ? (fetcher.data as { error?: string }).error || "Error saving form"
//               : "Error saving form"
//           );
//           setShowBanner(true);
//         }
//       }
//     }, [fetcher.data]);

//   const handleDiscard = () => {
//     setSaveBarVisible(false);
//   };

//   const handlePreview = () => {
//     console.log("Preview clicked");
//   };

//   // Width style helper
//   // Helper functions component ke andar add karo
// const getWidthStyle = (width: string) => {
//   switch (width) {
//     case "full": return { width: "100%" };
//     case "half": return { width: "48%" };
//     case "third": return { width: "31%" };
//     default: return { width: "100%" };
//   }
// };

// const getInputType = (subtitle: string) => {
//   switch (subtitle) {
//     case "email": return "email";
//     case "phone": return "tel";
//     case "number": return "number";
//     case "date": return "date";
//     default: return "text";
//   }
// };

// const quantityButtonStyle = {
//   backgroundColor: "#f3f4f6",
//   border: "1px solid #d1d5db",
//   color: "#374151",
//   borderRadius: "4px",
//   width: "30px",
//   height: "30px",
//   cursor: "pointer",
//   fontSize: "16px",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center"
// };

// // Get animation style based on selected animation
// const getAnimationStyle = (animation: string) => {
//   switch (animation) {
//     case "vibrate-left-right":
//       return { animation: "vibrateLeftRight 0.5s infinite" };
//     case "vibrate-top-bottom":
//       return { animation: "vibrateTopBottom 0.5s infinite" };
//     case "pulse":
//       return { animation: "pulse 2s infinite" };
//     case "bounce":
//       return { animation: "bounce 1s infinite" };
//     case "shake":
//       return { animation: "shake 0.5s infinite" };
//     case "flash":
//       return { animation: "flash 1s infinite" };
//     default:
//       return {};
//   }
// };
// // Add these console logs to track state changes
// console.log("🔍 Current State:", {
//   formsCount: forms.length,
//   selectedFormId,
//   selectedFormIndex, 
//   saveBarVisible,
//   fetcherState: fetcher.state,
//   hasFetcherData: !!fetcher.data
// });


//   return (
//     <Page fullWidth>
//       {/* CSS Animations component ke return statement mein add karo*/}
// <style>
//   {`
//     @keyframes vibrateLeftRight {
//       0%, 100% { transform: translateX(0); }
//       25% { transform: translateX(-5px); }
//       75% { transform: translateX(5px); }
//     }
    
//     @keyframes vibrateTopBottom {
//       0%, 100% { transform: translateY(0); }
//       25% { transform: translateY(-5px); }
//       75% { transform: translateY(5px); }
//     }
    
//     @keyframes pulse {
//       0%, 100% { transform: scale(1); }
//       50% { transform: scale(1.05); }
//     }
    
//     @keyframes bounce {
//       0%, 100% { transform: translateY(0); }
//       50% { transform: translateY(-10px); }
//     }
    
//     @keyframes shake {
//       0%, 100% { transform: translateX(0); }
//       10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
//       20%, 40%, 60%, 80% { transform: translateX(5px); }
//     }
    
//     @keyframes flash {
//       0%, 100% { opacity: 1; }
//       50% { opacity: 0.7; }
//     }
//   `}
// </style>
//       <TitleBar title="Form Builder" />

//       {showBanner && (
//         <Box paddingBlockStart="200">
//           <Banner tone={bannerStatus} onDismiss={() => setShowBanner(false)}>
//             {bannerMessage}
//           </Banner>
//         </Box>
//       )}

//       {/* Header Section */}
//       <Box paddingBlockStart="0" padding="200">
//         <InlineStack align="space-between" blockAlign="center">
//           <BlockStack gap="0">
//             <Text as="p" variant="headingXl">Form Builder</Text>
//             <Text as="p" variant="bodyMd">
//               Design and customize your COD order forms with drag-and-drop simplicity.
//             </Text>
//           </BlockStack>
//           <InlineStack gap="200">
//             <Button icon={ViewIcon} variant="secondary" size="medium" onClick={handlePreview}>
//               Preview
//             </Button>
//             <Button icon={SaveIcon} variant="primary" size="medium" tone="success" onClick={handleSave}>
//               Save Form
//             </Button>
//           </InlineStack>
//         </InlineStack>
//       </Box>

//       {/* Form Selection */}
//       <Box padding="300">
//         <Card>
//           <BlockStack gap="400">
//             <BlockStack gap="0">
//               <Text as="p" variant="headingXl">Select Form</Text>
//               <Text as="p" variant="bodyMd">Choose which form to edit or create a new one.</Text>
//             </BlockStack>

//             <InlineStack wrap={false} blockAlign="center" gap="1000">
//               <Select
//                 label="Select Form"
//                 labelHidden
//                 options={forms.map((f) => ({ label: f.name, value: f.id.toString() }))}
//                 value={selectedFormId.toString()}
//                 onChange={(value) => setSelectedFormId(Number(value))}
//               />

//               {showNewForm ? (
//                 <InlineStack gap="400">
//                   <input
//                     placeholder="Enter form name"
//                     value={newFormName}
//                     onChange={(e) => setNewFormName(e.target.value)}
//                     style={{
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                       height: "40px",
//                     }}
//                   />
//                   <ButtonGroup>
//                     <Button tone="success" variant="primary" onClick={handleAddNewForm}>
//                       Add
//                     </Button>
//                     <Button onClick={() => setShowNewForm(false)}>Cancel</Button>
//                   </ButtonGroup>
//                 </InlineStack>
//               ) : (
//                 <Button icon={PlusIcon} size="large" onClick={() => setShowNewForm(true)}>
//                   New Form
//                 </Button>
//               )}

//               <Button icon={DuplicateIcon} size="large" onClick={handleDuplicateForm}>
//                 Duplicate
//               </Button>

//               {selectedFormId !== -1 && (
//                 <Button icon={DeleteIcon} size="large" tone="critical" onClick={() => handleDeleteForm(selectedFormId)}>
//                   Delete
//                 </Button>
//               )}
//             </InlineStack>
//           </BlockStack>
//         </Card>
//       </Box>
      

//       {/* ---------- Fields + Preview Section ---------- */}
//           <Box padding="300">
//             <InlineStack gap="1000" align="start" wrap={false}>
//               {/* Left: Fields + Settings - Width 50% */}
//               <Box width="50%">
//                 <Card>
//                   <Box padding="200">
//                     <Text as="p" variant="headingXl">Form Fields</Text>
//                     <Text as="p" variant="bodyMd">
//                       Drag and drop to reorder fields. Click settings to customize.
//                     </Text>
//                   </Box>

//                   <DndContext
//                     sensors={sensors}
//                     collisionDetection={closestCenter}
//                     onDragEnd={handleDragEnd}
//                   >
//                     <SortableContext
//                       items={selectedForm.fields.map((f: any) => f.id)}
//                       strategy={verticalListSortingStrategy}
//                     >
//                       <BlockStack gap="500">
//                         {selectedForm.fields.map((field: any) => (
//                           <SortableItem
//                             key={field.id}
//                             field={field}
//                             onDelete={handleDelete}
//                             onToggleSettings={handleToggleSettings}
//                             onUpdateField={handleUpdateField}
//                             activeSettingsId={activeSettingsId}
//                           />
//                         ))}
//                       </BlockStack>
//                     </SortableContext>
//                   </DndContext>

//                   {/* Add New Field */}
//                   <Box padding="200">
//                     <Card>
//                       <BlockStack gap="400">
//                         <Text as="p" variant="headingMd">Add New Field</Text>

//                         <ButtonGroup>
//                           <Button
//                             pressed={fieldCategory === "standard"}
//                             onClick={() => handleCategoryChange("standard")}
//                           >
//                             Standard Fields
//                           </Button>
//                           <Button
//                             pressed={fieldCategory === "custom"}
//                             onClick={() => handleCategoryChange("custom")}
//                           >
//                             Custom Fields
//                           </Button>
//                         </ButtonGroup>

//                         <InlineStack gap="400" blockAlign="end">
//                           <Box width="70%">
//                             <Select
//                               label="Select field type"
//                               labelHidden
//                               options={
//                                 fieldCategory === "standard"
//                                   ? standardFieldTypes
//                                   : customFieldTypes
//                               }
//                               onChange={(value) => setSelectedFieldType(value)}
//                               value={selectedFieldType}
//                             />
//                           </Box>
//                           <Button
//                             variant="primary"
//                             onClick={addNewField}
//                             disabled={!selectedFieldType}
//                           >
//                             Add Field
//                           </Button>
//                         </InlineStack>
//                       </BlockStack>
//                     </Card>
//                   </Box>
//                 </Card>

//                 {/* Form Settings */}
//               <Box paddingBlockStart="400">
//                 <Card>
//                   <Box padding="200">
//                     <Text variant="headingXl" as="span">Form Settings</Text>
//                   </Box>
//                   <Card>
//                     <BlockStack gap="400">
//                       <TextField
//                         label="Form Title"
//                         value={selectedForm.settings?.formTitle || selectedForm.name || "Untitled Form"} 
//                         onChange={(value: string) => handleFormSettingsChange("formTitle", value)}
//                         autoComplete="off"
//                       />

//                       <TextField
//                         label="Button Text"
//                         value={selectedForm.settings?.buttonText || "Submit"} 
//                         onChange={(value: string) => handleFormSettingsChange("buttonText", value)}
//                         autoComplete="off"
//                       />

//                       <Box>
//                         <Text as="span" variant="bodyMd" fontWeight="bold">
//                           Primary Color
//                         </Text>
//                         <InlineStack gap="400" blockAlign="center">
//                           <input
//                             type="color"
//                             value={selectedForm.settings?.primaryColor || "#000000"} 
//                             onChange={(e) =>
//                               handleFormSettingsChange("primaryColor", e.target.value)
//                             }
//                             style={{
//                               width: "50px",
//                               height: "30px",
//                               borderRadius: "4px",
//                               border: "1px solid #d1d5db",
//                             }}
//                           />
//                           <Text as="span" variant="bodyMd">
//                             {selectedForm.settings?.primaryColor || "#000000"} {/* ✅ SAFE ACCESS */}
//                           </Text>
//                         </InlineStack>
//                       </Box>
//                     </BlockStack>
//                   </Card>
//                 </Card>
//               </Box>
               
//               </Box>

//               {/* ---------- Live Preview Section (RIGHT SIDE) */}
//             <Box width="50%">
//             <Card>
//               <Box padding="200">
//                 <Text variant="headingXl" as="h4">Live Preview</Text>
//                 <Text as="p" variant="bodyMd" tone="subdued">
//                   See how your form looks to customers.
//                 </Text>
//               </Box>

//               <Scrollable shadow style={{ maxHeight: "700px", overflowY: "auto" }}>
//                 <Box padding="200">
//                   <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
//                     {selectedForm.fields.map((field: any) => {
                      
//                       // 1. Form Title Field
//                       if (field.subtitle === "Form-Title") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{
//                               textAlign: "center",
//                               backgroundColor: field.bgColor,
//                               color: field.textColor,
//                               padding: "20px",
//                               borderRadius: "8px",
//                               border: `1px solid ${field.borderColor}`,
//                               marginBottom: "15px"
//                             }}>
//                               <h2 style={{ margin: 0, fontSize: field.fontSize || "24px" }}>
//                                 {field.titleText || "Order Now - Cash on Delivery"}
//                               </h2>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 2. Product Section
//                       if (field.subtitle === "product") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: "15px",
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               padding: "15px",
//                               borderRadius: "8px",
//                               marginBottom: "15px"
//                             }}>
//                               <img src="https://placedog.net/80/80" alt="Product" style={{ borderRadius: "6px" }} />
//                               <div style={{ flex: 1 }}>
//                                 <h4 style={{ margin: "0 0 5px 0" }}>{field.productName}</h4>
//                                 <p style={{ margin: "0 0 10px 0" }}>
//                                   <span style={{ color: "#008060", fontWeight: "bold" }}>{field.price}</span>{" "}
//                                   <span style={{ textDecoration: "line-through", opacity: 0.7 }}>{field.originalPrice}</span>
//                                 </p>
//                                 <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                                   <button onClick={() => changeQuantity(field.id, -1)} style={quantityButtonStyle}>-</button>
//                                   <span style={{ fontWeight: "bold" }}>{field.quantity}</span>
//                                   <button onClick={() => changeQuantity(field.id, 1)} style={quantityButtonStyle}>+</button>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 3. Quantity Offer
//                       if (field.subtitle === "Quantity Offer") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               padding: "15px",
//                               borderRadius: "8px",
//                               textAlign: "center",
//                               fontWeight: "bold",
//                               marginBottom: "15px"
//                             }}>
//                               <p style={{ margin: 0 }}>{field.offerText || "Buy 2+ items and save 15%!"}</p>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 4. Free Gift
//                       if (field.subtitle === "Free Gift") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               padding: "15px",
//                               borderRadius: "8px",
//                               textAlign: "center",
//                               marginBottom: "15px"
//                             }}>
//                               <h4 style={{ margin: "0 0 5px 0" }}>{field.giftName || "Free Gift: Carrying Case"}</h4>
//                               <p style={{ margin: 0 }}>{field.giftDescription || "With any purchase"}</p>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 5. Standard Input Fields (text, email, phone, textarea, number, date)
//                       if (["text", "email", "phone", "textarea", "number", "date"].includes(field.subtitle)) {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{ marginBottom: "15px" }}>
//                               <label style={{ 
//                                 color: field.textColor, 
//                                 display: "block", 
//                                 marginBottom: "5px",
//                                 fontWeight: "bold"
//                               }}>
//                                 {field.title} {field.required && "*"}
//                               </label>
//                               {field.subtitle === "textarea" ? (
//                                 <textarea
//                                   placeholder={field.placeholder}
//                                   required={field.required}
//                                   style={{
//                                     width: "100%",
//                                     backgroundColor: field.bgColor,
//                                     border: `1px solid ${field.borderColor}`,
//                                     color: field.textColor,
//                                     borderRadius: "6px",
//                                     padding: "10px",
//                                     minHeight: "80px",
//                                     resize: "vertical",
//                                   }}
//                                 />
//                               ) : (
//                                 <input
//                                   type={getInputType(field.subtitle)}
//                                   placeholder={field.placeholder}
//                                   required={field.required}
//                                   style={{
//                                     width: "100%",
//                                     backgroundColor: field.bgColor,
//                                     border: `1px solid ${field.borderColor}`,
//                                     color: field.textColor,
//                                     borderRadius: "6px",
//                                     padding: "10px",
//                                   }}
//                                 />
//                               )}
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 6. Dropdown Field
//                       if (field.subtitle === "dropdown") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{ marginBottom: "15px" }}>
//                               <label style={{ 
//                                 color: field.textColor, 
//                                 display: "block", 
//                                 marginBottom: "5px",
//                                 fontWeight: "bold"
//                               }}>
//                                 {field.title} {field.required && "*"}
//                               </label>
//                               <select
//                                 required={field.required}
//                                 style={{
//                                   width: "100%",
//                                   backgroundColor: field.bgColor,
//                                   border: `1px solid ${field.borderColor}`,
//                                   color: field.textColor,
//                                   borderRadius: "6px",
//                                   padding: "10px",
//                                 }}
//                               >
//                                 <option value="">Select an option</option>
//                                 <option value="option1">Option 1</option>
//                                 <option value="option2">Option 2</option>
//                                 <option value="option3">Option 3</option>
//                               </select>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 7. Country/State/City Fields
//                       if (["country", "state", "city"].includes(field.subtitle)) {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{ marginBottom: "15px" }}>
//                               <label style={{ 
//                                 color: field.textColor, 
//                                 display: "block", 
//                                 marginBottom: "5px",
//                                 fontWeight: "bold"
//                               }}>
//                                 {field.title} {field.required && "*"}
//                               </label>
//                               <input
//                                 type="text"
//                                 placeholder={`Enter your ${field.subtitle}`}
//                                 required={field.required}
//                                 style={{
//                                   width: "100%",
//                                   backgroundColor: field.bgColor,
//                                   border: `1px solid ${field.borderColor}`,
//                                   color: field.textColor,
//                                   borderRadius: "6px",
//                                   padding: "10px",
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 8. WhatsApp Button
//                       if (field.subtitle === "WhatsApp Button") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <button
//                               style={{
//                                 width: "100%",
//                                 backgroundColor: "#25D366",
//                                 border: `1px solid ${field.borderColor}`,
//                                 color: "#ffffff",
//                                 borderRadius: "8px",
//                                 padding: "12px",
//                                 fontWeight: "bold",
//                                 cursor: "pointer",
//                                 marginBottom: "15px",
//                                 display: "flex",
//                                 alignItems: "center",
//                                 justifyContent: "center",
//                                 gap: "10px"
//                               }}
//                             >
//                               <FaWhatsapp size={20} />
//                               {field.title || "Contact via WhatsApp"}
//                             </button>
//                           </div>
//                         );
//                       }

//                       // 9. Text/HTML Field
//                       if (field.subtitle === "Text/HTML Field") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div
//                               style={{
//                                 width: "100%",
//                                 backgroundColor: field.bgColor,
//                                 border: `1px solid ${field.borderColor}`,
//                                 color: field.textColor,
//                                 borderRadius: "8px",
//                                 padding: "15px",
//                                 marginBottom: "15px",
//                               }}
//                               dangerouslySetInnerHTML={{
//                                 __html: field.html || "<p>Custom text content</p>",
//                               }}
//                             />
//                           </div>
//                         );
//                       }

//                       // 10. Image Field
//                       if (field.subtitle === "Image Field") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div
//                               style={{
//                                 width: "100%",
//                                 backgroundColor: field.bgColor,
//                                 border: `1px solid ${field.borderColor}`,
//                                 borderRadius: "8px",
//                                 padding: "15px",
//                                 marginBottom: "15px",
//                                 textAlign: "center",
//                               }}
//                             >
//                               <img
//                                 src={field.imageUrl || "https://via.placeholder.com/300x150"}
//                                 alt="Custom"
//                                 style={{ 
//                                   maxWidth: "100%", 
//                                   borderRadius: "6px",
//                                   height: "auto"
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 11. Order Summary
//                       if (field.subtitle === "order Summary") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div
//                               style={{
//                                 width: "100%",
//                                 backgroundColor: field.bgColor,
//                                 border: `1px solid ${field.borderColor}`,
//                                 color: field.textColor,
//                                 borderRadius: "8px",
//                                 padding: "15px",
//                                 marginBottom: "15px",
//                               }}
//                             >
//                               <h4 style={{ margin: "0 0 10px 0" }}>Order Summary</h4>
//                               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
//                                 <span>Subtotal:</span>
//                                 <span>$89.99</span>
//                               </div>
//                               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
//                                 <span>Shipping:</span>
//                                 <span>$5.00</span>
//                               </div>
//                               <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
//                                 <span>Discount:</span>
//                                 <span style={{ color: "#008060" }}>-$13.50</span>
//                               </div>
//                               <hr style={{ margin: "10px 0", border: "none", borderTop: "1px solid #ddd" }} />
//                               <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
//                                 <span>Total:</span>
//                                 <span>$81.49</span>
//                               </div>
//                             </div>
//                           </div>
//                         );
//                       }

//                       // 12. Submit Button
//                       // Submit Button Field Preview with Animations
//                         if (field.subtitle === "Submit Button") {
//                           return (
//                             <div key={field.id} style={getWidthStyle(field.width)}>
//                               <button
//                                 style={{
//                                   background: field.gradient === "none" ? field.bgColor : field.gradient,
//                                   width: "100%",
//                                   borderRadius: "8px",
//                                   height: "45px",
//                                   color: field.textColor,
//                                   fontWeight: "bold",
//                                   cursor: "pointer",
//                                   border: "none",
//                                   fontSize: "16px",
//                                   marginBottom: "15px",
//                                   ...getAnimationStyle(field.animation || "none"),
//                                 }}
//                                 onClick={() => alert("Order Placed!")}
//                               >
//                                 {field.buttonText || "Submit Order"}
//                               </button>
//                             </div>
//                           );
//                         }

//                       // 13. Input Field (Custom)
//                       if (field.subtitle === "Input Field") {
//                         return (
//                           <div key={field.id} style={getWidthStyle(field.width)}>
//                             <div style={{ marginBottom: "15px" }}>
//                               <label style={{ 
//                                 color: field.textColor, 
//                                 display: "block", 
//                                 marginBottom: "5px",
//                                 fontWeight: "bold"
//                               }}>
//                                 {field.title} {field.required && "*"}
//                               </label>
//                               <input
//                                 type="text"
//                                 placeholder={field.placeholder}
//                                 required={field.required}
//                                 style={{
//                                   width: "100%",
//                                   backgroundColor: field.bgColor,
//                                   border: `1px solid ${field.borderColor}`,
//                                   color: field.textColor,
//                                   borderRadius: "6px",
//                                   padding: "10px",
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         );
//                       }

//                       // Default case for any unhandled field types
//                       return (
//                         <div key={field.id} style={getWidthStyle(field.width)}>
//                           <div style={{
//                             backgroundColor: field.bgColor,
//                             border: `1px solid ${field.borderColor}`,
//                             color: field.textColor,
//                             padding: "15px",
//                             borderRadius: "8px",
//                             marginBottom: "15px",
//                             textAlign: "center"
//                           }}>
//                             <strong>{field.title}</strong>
//                             <p style={{ margin: "5px 0 0 0", opacity: 0.7 }}>{field.subtitle}</p>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </Box>
//               </Scrollable>
//             </Card>
//           </Box>
//           </InlineStack>
//         </Box>

//                 {/* Save Bar */}

//                 {/* ✅ Save Bar - YEH JSX MEIN ADD KARO */}
//                 {saveBarVisible && (
//                   <Box padding="200" style={{ position: 'sticky', bottom: 0, backgroundColor: 'white', borderTop: '1px solid #e1e3e5' }}>
//                     <Card>
//                       <InlineStack align="space-between" blockAlign="center">
//                         <Text as="p" variant="bodyMd" tone="subdued">
//                           You have unsaved changes
//                         </Text>
//                         <InlineStack gap="200">
//                           <Button onClick={handleDiscard} variant="secondary">
//                             Discard
//                           </Button>
//                           <Button onClick={handleSave} variant="primary" tone="success">
//                             Save changes
//                           </Button>
//                         </InlineStack>
//                       </InlineStack>
//                     </Card>
//                   </Box>
//                 )}
              
//     </Page>
//   )
// }


