
import {
  Box,
  Card,
  Page,
  InlineStack,
  InlineGrid,
  Text,
  ResourceList,
  Badge,
  Button,
  BlockStack,
  Icon,
} from "@shopify/polaris";
import { 
    CashDollarIcon,
    ShieldPersonIcon, 
    ArrowDiagonalIcon, 
    OrderIcon,
    ViewIcon, 
    AlertTriangleIcon, 
    StatusActiveIcon 
  } from '@shopify/polaris-icons';
import { TitleBar } from "@shopify/app-bridge-react";

export default function Dashboard() {
  return (
    <Page>
      <TitleBar title="Dashboard" />
      <Box padding="400">
        <Text variant="headingXl" as="h1">
          Dashboard
        </Text>
        <Text variant="bodyMd" as="p" tone="subdued">
          Welcome back! Here's what's happening with your COD orders today.
        </Text>
      </Box>

      <InlineGrid columns={{ xs: 1, sm: 2, md: 4 }} gap="400">

        <Card>
          <InlineStack align="space-between">
            <Text as="h3" variant="headingSm">
              Today's Orders
            </Text>
            <Icon source={OrderIcon} tone="base" />
          </InlineStack>
          <Text as="h2" variant="heading2xl">
            47
          </Text>
          <Text as="p" tone="subdued">
            from yesterday
            <Text as="span" tone="success">
              +12%
            </Text>
          </Text>
        </Card>

        <Card>
          <InlineStack align="space-between">
            <Text as="h3" variant="headingSm">
              Conversion Rate
            </Text>
            <Icon source={ArrowDiagonalIcon} tone="base" />
          </InlineStack>
          <Text as="h2" variant="heading2xl">
            68.5%
          </Text>
          <Text as="p" tone="subdued">
            from last week{" "}
            <Text as="span" tone="success">
              +3.2%
            </Text>
          </Text>
        </Card>

        <Card>
          <InlineStack align="space-between">
            <Text as="h3" variant="headingSm">
              Revenue Today
            </Text>
            <Icon source={CashDollarIcon} tone="base" />
          </InlineStack>

          <Text as="h2" variant="heading2xl">
            $8,547
          </Text>
          <Text as="p" tone="subdued">
            from yesterday{" "}
            <Text as="span" tone="success">
              +8.1%
            </Text>
          </Text>
        </Card>

        <Card>
          <InlineStack align="space-between">
            <Text as="h3" variant="headingSm">
              Fraud Alerts
            </Text>
            <Icon source={ShieldPersonIcon} tone="base" />
          </InlineStack>
          <Text as="h2" variant="heading2xl">
            2
          </Text>
          <Text as="p" tone="subdued">requires attention</Text>
        </Card>
      </InlineGrid>

      <Box paddingBlockStart="600">
        <InlineGrid columns={{ xs: 1, sm: 2 }} gap="400">
          <Card>
            <Box padding="400">
              <InlineStack align="space-between" blockAlign="center">
                <Box>
                  <Text variant="headingXl" as="h1">
                    Recent Orders
                  </Text>
                  <Text as="p" variant="bodySm">
                    Latest COD orders from your store
                  </Text>
                </Box>
                <Button icon={ViewIcon}>View All</Button>
              </InlineStack>
            </Box>
            <ResourceList
              resourceName={{ singular: 'order', plural: 'orders' }}
              items={[
                {
                  id: '#COD-1234',
                  name: 'Sarah Johnson',
                  product: 'Premium Skincare Set',
                  price: '$149.99',
                  time: '2 mins ago',
                  status: 'confirmed',
                },
                {
                  id: '#COD-1235',
                  name: 'Mike Chen',
                  product: 'Wireless Earbuds Pro',
                  price: '$89.99',
                  time: '5 mins ago',
                  status: 'pending',
                },
                {
                  id: '#COD-1236',
                  name: 'Emma Davis',
                  product: 'Smart Watch Bundle',
                  price: '$299.99',
                  time: '12 mins ago',
                  status: 'verified',
                },
                {
                  id: '#COD-1237',
                  name: 'John Smith',
                  product: 'Gaming Headset',
                  price: '$129.99',
                  time: '18 mins ago',
                  status: 'fraud',
                },
              ]}
              renderItem={(item) => {
                const { id, name, product, price, time, status } = item;

                let statuss = {
                  confirmed: { tone: 'success', text: 'Confirmed' },
                  pending: { tone: 'info', text: 'Pending' },
                  verified: { tone: 'attention', text: 'Verified' },
                  fraud: { tone: 'critical', text: 'Fraud Alert' },
                }[status];

                return (
                  <Box paddingBlockEnd="600">
                    <Card>
                      <Box>
                        <InlineStack align="space-between">
                          <InlineStack gap="200" blockAlign="center">
                            <Text as="p" variant="bodyMd" fontWeight="bold">
                              {id}
                            </Text>
                            <Badge
                              tone={statuss?.tone === "status" ? "critical" : "info"}
                            >
                              {statuss?.text}
                            </Badge>
                          </InlineStack>
                          <Box>
                            <Text as="p" variant="bodyMd" fontWeight="bold">{price}</Text>
                            <Text tone="subdued" as="p" variant="bodySm">
                              {time}
                            </Text>
                          </Box>
                        </InlineStack>
                        <Text as="p" variant="bodyMd" >{name}</Text>
                        <Text fontWeight="semibold" as="p" variant="bodyMd">{product}</Text>
                      </Box>
                    </Card>
                  </Box>
                );
              }}
            />
          </Card>

          <Card>
            <Box padding="400">
              <InlineStack gap="200" blockAlign="center">
                <Text variant="headingXl" as="h1">
                  Fraud Alerts
                </Text>
                <Icon source={AlertTriangleIcon} tone="base" />
              </InlineStack>
              <Text as="p" variant="bodySm">Orders requiring manual review</Text>
            </Box>

            <ResourceList
              resourceName={{ singular: 'alert', plural: 'alerts' }}
              items={[
                {
                  id: '#COD-1237',
                  reason: 'Multiple orders from same IP',
                  risk: 'high',
                },
                {
                  id: '#COD-1224',
                  reason: 'Unusual delivery address',
                  risk: 'medium',
                },
              ]}
              renderItem={(item) => {
                const { id, reason, risk } = item;

                const riskLabel = {
                  high: 'High Risk',
                  medium: 'Medium Risk',
                }[risk];

                return (
                  <Box paddingBlockEnd="600">
                    <Card>
                      <Box>
                        <InlineStack align="space-between">
                          <Text as="p" variant="bodyMd" fontWeight="bold">{id}</Text>
                          <Badge tone={riskLabel === "High Risk" ? "critical" : undefined}>
                            {riskLabel}
                          </Badge>
                        </InlineStack>

                        <Text tone="subdued" as="p">{reason}</Text>

                        <InlineStack gap="400">
                          <Button icon={StatusActiveIcon} size="large" variant="secondary">Approve</Button>
                          <Button size="large" tone="critical" variant="primary">Block</Button>
                        </InlineStack>
                      </Box>
                    </Card>
                  </Box>
                );
              }}
            />
            <Box padding="400" borderBlockStartWidth="025" borderColor="border">
              <Button fullWidth variant="primary" tone="success">View All Alerts</Button>
            </Box>
          </Card>
        </InlineGrid>
      </Box>

      <Box paddingBlockStart="600">
        <InlineGrid columns={1} gap="400">
          <Card>
            <Box padding="600">
              <BlockStack gap="200">
                <Text variant="headingLg" as="h2">
                  Quick Actions
                </Text>
                <Text as="p" variant="bodySm" tone="subdued">
                  Common tasks to manage your COD forms
                </Text>
              </BlockStack>
            </Box>

            <Box padding="400">
              <InlineGrid columns={3} gap="400">
                <Button
                  fullWidth
                  variant="primary"
                  tone="success"
                  size="large"
                  icon={OrderIcon}
                >
                  Create New Form
                </Button>

                <Button 
                fullWidth 
                variant="primary" 
                tone="success" 
                size="large" 
                icon={ArrowDiagonalIcon}>
                  {/* <BlockStack align="center" gap="200"> */}
                  {/* </BlockStack> */}
                    Add Upsell Offer
                </Button>

                <Button 
                fullWidth 
                variant="primary" 
                tone="success" 
                size="large" 
                icon={ShieldPersonIcon}>
                  {/* <BlockStack align="center" gap="200"> */}
                  {/* </BlockStack> */}
                   
                    Review Security
                </Button>
              </InlineGrid>
            </Box>
          </Card>
        </InlineGrid>
      </Box>
    </Page>
  );
}




































// // app/routes/app.form.tsx
// import React, { useState } from "react";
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
//   Thumbnail,
//   Page,
//   TextField,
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
// } from "@shopify/polaris-icons";

// import { SaveBar, useAppBridge, TitleBar } from "@shopify/app-bridge-react";

// // Dnd-kit imports for drag and drop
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

// // SortableItem component
// function SortableItem({
//   field,
//   onDelete,
//   onToggleSettings,
//   onUpdateField,
//   activeSettingsId,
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

//   return (
//     <div ref={setNodeRef} style={style}>
//       <Card padding="300">
//         <InlineStack align="space-between" blockAlign="center">
//           <InlineStack gap="500" blockAlign="center">
//             {/* Make the drag handle functional */}
//             <div
//               {...attributes}
//               {...listeners}
//               style={{ cursor: isDragging ? "grabbing" : "grab" }}
//             >
//               <Icon source={DragHandleIcon} tone="subdued" />
//             </div>
//             <Icon source={field.icon} tone="primary" />
//             <BlockStack>
//               <Text variant="headingMd">{field.title}</Text>
//               <Text variant="bodySm" tone="subdued">
//                 {field.subtitle}
//               </Text>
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

//       {/* Settings panel */}
//       {activeSettingsId === field.id && (
//         <Card sectioned>
//           <BlockStack gap="400">
//             <input
//               value={field.title}
//               onChange={(e) => onUpdateField(field.id, "title", e.target.value)}
//               placeholder="Field Label"
//               style={{
//                 padding: "8px",
//                 borderRadius: "6px",
//                 border: "1px solid #ccc",
//                 width: "100%",
//               }}
//             />
//             <input
//               value={field.placeholder}
//               onChange={(e) =>
//                 onUpdateField(field.id, "placeholder", e.target.value)
//               }
//               placeholder="Placeholder"
//               style={{
//                 padding: "8px",
//                 borderRadius: "6px",
//                 border: "1px solid #ccc",
//                 width: "100%",
//               }}
//             />
//             <InlineStack gap="200" blockAlign="center" wrap={false}>
//               <Box width="50%">
//                 <Text as="span" variant="bodyMd" fontWeight="bold">
//                   Width
//                 </Text>
//                 <select
//                   value={field.width}
//                   onChange={(e) =>
//                     onUpdateField(field.id, "width", e.target.value)
//                   }
//                   style={{
//                     width: "100%",
//                     padding: "6px",
//                     borderRadius: "6px",
//                   }}
//                 >
//                   <option value="full">Full Width</option>
//                   <option value="half">Half Width</option>
//                   <option value="third">Third Width</option>
//                 </select>
//               </Box>

//               <Box width="50%">
//                 <Text as="span" variant="bodyMd" fontWeight="bold">
//                   Required
//                 </Text>
//                 <select
//                   value={field.required ? "required" : "optional"}
//                   onChange={(e) =>
//                     onUpdateField(
//                       field.id,
//                       "required",
//                       e.target.value === "required",
//                     )
//                   }
//                   style={{
//                     width: "100%",
//                     padding: "6px",
//                     borderRadius: "6px",
//                   }}
//                 >
//                   <option value="required">Yes</option>
//                   <option value="optional">No</option>
//                 </select>
//               </Box>
//             </InlineStack>

//             <InlineStack gap="200" blockAlign="start" wrap={false}>
//               {["bgColor", "borderColor", "textColor"].map((colorKey) => (
//                 <Box
//                   key={colorKey}
//                   style={{
//                     flex: 1,
//                     display: "flex",
//                     flexDirection: "column",
//                   }}
//                 >
//                   <Text as="span" variant="bodyMd" fontWeight="bold">
//                     {colorKey === "bgColor"
//                       ? "Background"
//                       : colorKey === "borderColor"
//                         ? "Border"
//                         : "Text"}
//                   </Text>
//                   <input
//                     type="color"
//                     value={field[colorKey as keyof typeof field] as string}
//                     onChange={(e) =>
//                       onUpdateField(field.id, colorKey, e.target.value)
//                     }
//                     style={{
//                       width: "100%",
//                       height: "35px",
//                       borderRadius: "8px",
//                       border: "1px solid #ccc",
//                     }}
//                   />
//                 </Box>
//               ))}
//             </InlineStack>
//           </BlockStack>
//         </Card>
//       )}
//     </div>
//   );
// }

// export default function FormBuilder() {
//   const [selectedForm, setSelectedForm] = useState("default");
//   const [quantity, setQuantity] = useState(1);
//   const increment = () => setQuantity((prev) => prev + 1);
//   const decrement = () => setQuantity((prev) => (prev > 0 ? prev - 1 : 0));
//   const [newFormName, setNewFormName] = useState("");
//   const [showNewForm, setShowNewForm] = useState(false);
//   const [showDeleteCopy, setShowDeleteCopy] = useState(false);

//   const handleSave = () => {
//     console.log("Saving");
//     shopify.saveBar.hide("my-save-bar");
//   };

//   const handleDiscard = () => {
//     console.log("Discarding");
//     shopify.saveBar.hide("my-save-bar");
//   };

//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     address: "",
//   });

//   const [formOptions, setFormOptions] = useState([
//     { label: "Default COD Form", value: "default" },
//     { label: "Form 2", value: "form2" },
//     { label: "Form 3", value: "form3" },
//   ]);

//   const [activeSettingsId, setActiveSettingsId] = useState<number | null>(null);

//   const [formFields, setFormFields] = useState([
//     {
//       id: 1,
//       title: "Form Title",
//       subtitle: "Form-Title",
//       icon: TextTitleIcon,
//       required: false,
//       width: "full",
//       bgColor: "#ffffff",
//       borderColor: "#000000",
//       textColor: "#000000",
//       placeholder: "",
//       titleText: "Order Now - Cash on Delivery",
//       subtitleText: "Fill out the form below",
//     },
//     {
//       id: 2,
//       title: "Product Section",
//       subtitle: "product",
//       icon: ImagesIcon,
//       required: false,
//       width: "full",
//       bgColor: "#ffffff",
//       borderColor: "#000000",
//       textColor: "#000000",
//       placeholder: "",
//       productName: "Premium Wireless Headphones",
//       price: "$89.99",
//       originalPrice: "$129.99",
//     },
//     {
//       id: 3,
//       title: "Quantity Offer",
//       subtitle: "Quantity Offer",
//       icon: ReceiptDollarFilledIcon,
//       required: false,
//       width: "full",
//       bgColor: "#ffffff",
//       borderColor: "#000000",
//       textColor: "#000000",
//       placeholder: "",
//       offerText: "Buy 2+ items and save 15%!",
//     },
//     {
//       id: 4,
//       title: "Free Gift",
//       subtitle: "Free Gift",
//       icon: ImagesIcon,
//       required: false,
//       width: "full",
//       bgColor: "#ffffff",
//       borderColor: "#000000",
//       textColor: "#000000",
//       placeholder: "",
//       giftName: "Free Gift: Carrying Case",
//       giftDescription: "With any purchase",
//     },
//     {
//       id: 5,
//       title: "Full Name",
//       subtitle: "text",
//       icon: TextTitleIcon,
//       required: true,
//       width: "full",
//       bgColor: "#ffffff",
//       borderColor: "#000000",
//       textColor: "#000000",
//       placeholder: "Enter your name",
//     },
//     {
//       id: 6,
//       title: "Email Address",
//       subtitle: "email",
//       icon: EmailIcon,
//       required: true,
//       width: "full",
//       bgColor: "#ffffff",
//       borderColor: "#000000",
//       textColor: "#000000",
//       placeholder: "Enter your email",
//     },
//     {
//       id: 7,
//       title: "Phone Number",
//       subtitle: "phone",
//       icon: PhoneIcon,
//       required: true,
//       width: "full",
//       bgColor: "#ffffff",
//       borderColor: "#000000",
//       textColor: "#000000",
//       placeholder: "Enter your phone",
//     },
//     {
//       id: 8,
//       title: "Delivery Address",
//       subtitle: "textarea",
//       icon: LocationIcon,
//       required: true,
//       width: "full",
//       bgColor: "#ffffff",
//       borderColor: "#000000",
//       textColor: "#000000",
//       placeholder: "Enter delivery address",
//     },
//   ]);

//   // Form Settings State
//   const [formSettings, setFormSettings] = useState({
//     formTitle: "Order Now - Cash on Delivery",
//     buttonText: "Place Order",
//     primaryColor: "#000000",
//   });

//   // Add New Field State
//   const [showAddField, setShowAddField] = useState(false);
//   const [selectedFieldType, setSelectedFieldType] = useState("");
//   const [fieldCategory, setFieldCategory] = useState<"standard" | "custom">(
//     "standard",
//   );

//   // Field types for Add New Field section
//   const standardFieldTypes = [
//     { label: "Text", value: "text" },
//     { label: "Email", value: "email" },
//     { label: "Phone", value: "phone" },
//     { label: "Textarea", value: "textarea" },
//     { label: "Dropdown", value: "dropdown" },
//     { label: "Checkbox", value: "checkbox" },
//     { label: "Radio", value: "radio" },
//   ];

//   const customFieldTypes = [
//     { label: "Form Title", value: "form-title" },
//     { label: "Product Section", value: "product" },
//     { label: "Quantity Offer", value: "quantity-offer" },
//     { label: "Free Gift", value: "free-gift" },
//   ];

//   // Function to add new field
//   const addNewField = () => {
//     if (!selectedFieldType) return;

//     let newField;

//     if (fieldCategory === "standard") {
//       newField = {
//         id: Date.now(),
//         title:
//           selectedFieldType.charAt(0).toUpperCase() +
//           selectedFieldType.slice(1),
//         subtitle: selectedFieldType,
//         icon: TextTitleIcon,
//         required: false,
//         width: "full",
//         bgColor: "#ffffff",
//         borderColor: "#000000",
//         textColor: "#000000",
//         placeholder: `Enter your ${selectedFieldType}`,
//       };
//     } else {
//       // Handle custom field types
//       switch (selectedFieldType) {
//         case "form-title":
//           newField = {
//             id: Date.now(),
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
//             subtitleText: "Fill out the form below",
//           };
//           break;
//         case "product":
//           newField = {
//             id: Date.now(),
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
//           };
//           break;
//         case "quantity-offer":
//           newField = {
//             id: Date.now(),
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
//         case "free-gift":
//           newField = {
//             id: Date.now(),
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
//         default:
//           return;
//       }
//     }

//     setFormFields((prev) => [...prev, newField]);
//     setSelectedFieldType("");
//     setShowAddField(false);
//   };

//   // Set up sensors for drag and drop
//   const sensors = useSensors(
//     useSensor(PointerSensor),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     }),
//   );

//   // Handle drag end event
//   function handleDragEnd(event: DragEndEvent) {
//     const { active, over } = event;

//     if (active.id !== over?.id) {
//       setFormFields((items) => {
//         const oldIndex = items.findIndex((item) => item.id === active.id);
//         const newIndex = items.findIndex((item) => item.id === over.id);

//         return arrayMove(items, oldIndex, newIndex);
//       });
//     }
//   }

//   const handleDelete = (id: number) => {
//     setFormFields((prev) => prev.filter((field) => field.id !== id));
//   };

//   const handleToggleSettings = (id: number) => {
//     setActiveSettingsId((prev) => (prev === id ? null : id));
//   };

//   const handleUpdateField = (id: number, key: string, value: any) => {
//     setFormFields((prev) =>
//       prev.map((field) =>
//         field.id === id ? { ...field, [key]: value } : field,
//       ),
//     );
//   };

//   const handleFormDataChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleFormSettingsChange = (key: string, value: string) => {
//     setFormSettings((prev) => ({ ...prev, [key]: value }));

//     // Agar form title update ho raha hai to form title field ko bhi update karo
//     if (key === "formTitle") {
//       setFormFields((prev) =>
//         prev.map((field) =>
//           field.subtitle === "Form-Title"
//             ? { ...field, titleText: value }
//             : field,
//         ),
//       );
//     }
//   };

//   return (
//     <Page fullWidth>
//       <TitleBar title="Form Builder"></TitleBar>

//       {/* Header */}
//       <InlineStack wrap={false} align="space-between" blockAlign="center">
//         {/* Header content remains the same */}
//       </InlineStack>

//       {/* ========== SELECT FORM SECTION ========== */}
//       <Box padding="300">
//         <Card title="Select Form" sectioned>
//           <BlockStack gap="500">
//             <Text variant="headingXl">Select Form</Text>
//             <InlineStack wrap={false} blockAlign="center" gap="1000">
//               <Select
//                 labelHidden
//                 options={formOptions}
//                 onChange={setSelectedForm}
//                 value={selectedForm}
//               />

//               {showNewForm ? (
//                 <InlineStack gap="400" blockAlign="center">
//                   <input
//                     placeholder="Enter form name"
//                     value={newFormName}
//                     onChange={(e) => setNewFormName(e.target.value)}
//                     style={{
//                       padding: "8px",
//                       borderRadius: "6px",
//                       border: "1px solid #ccc",
//                     }}
//                   />
//                   <ButtonGroup>
//                     <Button
//                       tone="success"
//                       variant="primary"
//                       onClick={() => {
//                         if (newFormName.trim() !== "") {
//                           const newOption = {
//                             label: newFormName,
//                             value: newFormName
//                               .toLowerCase()
//                               .replace(/\s+/g, "-"),
//                           };
//                           setFormOptions((prev) => [...prev, newOption]);
//                           setSelectedForm(newOption.value);
//                           setNewFormName("");
//                           setShowNewForm(false);
//                         }
//                       }}
//                     >
//                       Add
//                     </Button>
//                     <Button onClick={() => setShowNewForm(false)}>
//                       Cancel
//                     </Button>
//                   </ButtonGroup>
//                 </InlineStack>
//               ) : (
//                 <Button
//                   icon={PlusIcon}
//                   size="large"
//                   onClick={() => setShowNewForm(true)}
//                 >
//                   New Form
//                 </Button>
//               )}

//               <Button
//                 icon={DuplicateIcon}
//                 size="large"
//                 onClick={() => {
//                   const copyExists = formOptions.some(
//                     (opt) => opt.value === "default-copy",
//                   );
//                   if (!copyExists) {
//                     const newOption = {
//                       label: "Default COD Form (copy)",
//                       value: "default-copy",
//                     };
//                     setFormOptions((prev) => [...prev, newOption]);
//                     setSelectedForm("default-copy");
//                     setShowDeleteCopy(true);
//                   }
//                 }}
//               >
//                 Duplicate
//               </Button>

//               {showDeleteCopy && (
//                 <Button
//                   icon={DeleteIcon}
//                   size="large"
//                   tone="critical"
//                   onClick={() => {
//                     setFormOptions((prev) =>
//                       prev.filter((opt) => opt.value !== "default-copy"),
//                     );
//                     setSelectedForm("default");
//                     setShowDeleteCopy(false);
//                   }}
//                 >
//                   Delete
//                 </Button>
//               )}
//             </InlineStack>
//           </BlockStack>
//         </Card>
//       </Box>

//       {/* ========== FORM FIELDS + LIVE PREVIEW ========== */}
//       <Box padding="300">
//         <InlineStack gap="1000" align="start" wrap={false}>
//           {/* Left: Fields and Settings */}
//           <Box width="50%">
//             {/* ========== FORM FIELDS CARD ========== */}
//             <Card>
//               <Box padding={200}>
//                 <Text variant="headingXl">Form Fields</Text>
//                 <Text variant="headingMd">
//                   Drag and drop to reorder fields. Click settings to customize.
//                 </Text>
//               </Box>

//               {/* DndContext for drag and drop */}
//               <DndContext
//                 sensors={sensors}
//                 collisionDetection={closestCenter}
//                 onDragEnd={handleDragEnd}
//               >
//                 <SortableContext
//                   items={formFields}
//                   strategy={verticalListSortingStrategy}
//                 >
//                   <BlockStack gap="500">
//                     {formFields.map((field) => (
//                       <SortableItem
//                         key={field.id}
//                         field={field}
//                         onDelete={handleDelete}
//                         onToggleSettings={handleToggleSettings}
//                         onUpdateField={handleUpdateField}
//                         activeSettingsId={activeSettingsId}
//                       />
//                     ))}
//                   </BlockStack>
//                 </SortableContext>
//               </DndContext>

//               {/* ========== ADD NEW FIELD SECTION ========== */}
//               <Box padding={200}>
//                 <Card sectioned>
//                   <BlockStack gap="400">
//                     <Text variant="headingMd">Add New Field</Text>

//                     {/* Field Category Selection Buttons */}
//                     <ButtonGroup>
//                       <Button
//                         pressed={fieldCategory === "standard"}
//                         onClick={() => setFieldCategory("standard")}
//                       >
//                         Standard Fields
//                       </Button>
//                       <Button
//                         pressed={fieldCategory === "custom"}
//                         onClick={() => setFieldCategory("custom")}
//                       >
//                         Custom Fields
//                       </Button>
//                     </ButtonGroup>

//                     <InlineStack gap="400" blockAlign="end">
//                       <Box width="70%">
//                         <Select
//                           label="Select field type"
//                           labelHidden
//                           options={
//                             fieldCategory === "standard"
//                               ? standardFieldTypes
//                               : customFieldTypes
//                           }
//                           onChange={setSelectedFieldType}
//                           value={selectedFieldType}
//                           placeholder="Choose field type"
//                         />
//                       </Box>
//                       <Button
//                         variant="primary"
//                         onClick={addNewField}
//                         disabled={!selectedFieldType}
//                       >
//                         Add Field
//                       </Button>
//                     </InlineStack>
//                   </BlockStack>
//                 </Card>
//               </Box>
//             </Card>

//             {/* ========== FORM SETTINGS CARD ========== */}
//             <Box paddingBlockStart="400" padding={200}>
//               <Card>
//                 <Box padding={200}>
//                   <Text variant="headingXl">Form Settings </Text>
//                 </Box>
//                 <Card sectioned>
//                   <BlockStack gap="400">
//                     <TextField
//                       label="Form Title"
//                       value={formSettings.formTitle}
//                       onChange={(value) =>
//                         handleFormSettingsChange("formTitle", value)
//                       }
//                       autoComplete="off"
//                     />
//                     <TextField
//                       label="Button Text"
//                       value={formSettings.buttonText}
//                       onChange={(value) =>
//                         handleFormSettingsChange("buttonText", value)
//                       }
//                       autoComplete="off"
//                     />
//                     <Box>
//                       <Text as="span" variant="bodyMd" fontWeight="bold">
//                         Primary Color
//                       </Text>
//                       <InlineStack gap="400" blockAlign="center">
//                         <input
//                           type="color"
//                           value={formSettings.primaryColor}
//                           onChange={(e) =>
//                             handleFormSettingsChange(
//                               "primaryColor",
//                               e.target.value,
//                             )
//                           }
//                           style={{
//                             width: "100%",
//                             height: "40px",
//                             borderRadius: "8px",
//                             border: "1px solid #ccc",
//                           }}
//                         />
//                         <Text variant="bodyMd">
//                           {formSettings.primaryColor}
//                         </Text>
//                       </InlineStack>
//                     </Box>
//                   </BlockStack>
//                 </Card>
//               </Card>
//             </Box>
//           </Box>

//           {/* ========== LIVE PREVIEW CARD ========== */}
//           <Box width="50%">
//             <Card>
//               <Text variant="headingXl" as="h4">
//                 Live Preview
//               </Text>
//               <Text as="p" variant="bodyMd" tone="subdued">
//                 See how your form looks to customers.
//               </Text>

//               <BlockStack gap="500">
//                 {/* Render fields in the order they appear in formFields array */}
//                 {formFields.map((field) => {
//                   // Form Title
//                   if (field.subtitle === "Form-Title") {
//                     return (
//                       <Card
//                         key={field.id}
//                         sectioned
//                         style={{
//                           backgroundColor: field.bgColor,
//                           borderColor: field.borderColor,
//                           color: field.textColor,
//                         }}
//                       >
//                         <BlockStack gap="200">
//                           <Text
//                             variant="headingMd"
//                             as="h3"
//                             alignment="center"
//                             style={{ color: field.textColor }}
//                           >
//                             {field.titleText || "Order Now - Cash on Delivery"}
//                           </Text>
//                           <Text
//                             variant="bodyMd"
//                             alignment="center"
//                             style={{ color: field.textColor }}
//                           >
//                             {field.subtitleText || "Fill out the form below"}
//                           </Text>
//                         </BlockStack>
//                       </Card>
//                     );
//                   }

//                   // Product Section
//                   if (field.subtitle === "product") {
//                     return (
//                       <Card
//                         key={field.id}
//                         sectioned
//                         style={{
//                           backgroundColor: field.bgColor,
//                           borderColor: field.borderColor,
//                           color: field.textColor,
//                         }}
//                       >
//                         <InlineStack align="start" gap="500">
//                           <Thumbnail
//                             source="https://placedog.net/100/100"
//                             alt="Free Gift"
//                             size="large"
//                           />
//                           <BlockStack gap="200">
//                             <Text
//                               variant="headingMd"
//                               style={{ color: field.textColor }}
//                             >
//                               {field.productName ||
//                                 "Premium Wireless Headphones"}
//                             </Text>
//                             <InlineStack gap="200">
//                               <Text
//                                 variant="headingMd"
//                                 style={{ color: field.textColor }}
//                               >
//                                 {field.price || "$89.99"}
//                               </Text>
//                               <Text variant="bodySm" tone="subdued" as="s">
//                                 {field.originalPrice || "$129.99"}
//                               </Text>
//                             </InlineStack>
//                             <InlineStack gap="500">
//                               <Button onClick={decrement}>-</Button>
//                               <Text variant="bodySm">{quantity}</Text>
//                               <Button onClick={increment}>+</Button>
//                             </InlineStack>
//                           </BlockStack>
//                         </InlineStack>
//                       </Card>
//                     );
//                   }

//                   // Quantity Offer
//                   if (field.subtitle === "Quantity Offer") {
//                     return (
//                       <Card
//                         key={field.id}
//                         sectioned
//                         style={{
//                           backgroundColor: field.bgColor,
//                           borderColor: field.borderColor,
//                           color: field.textColor,
//                         }}
//                       >
//                         <Text
//                           variant="bodyMd"
//                           style={{ color: field.textColor }}
//                         >
//                           {field.offerText || "Buy 2+ items and save 15%!"}
//                         </Text>
//                       </Card>
//                     );
//                   }

//                   // Free Gift
//                   if (field.subtitle === "Free Gift") {
//                     return (
//                       <Card
//                         key={field.id}
//                         sectioned
//                         style={{
//                           backgroundColor: field.bgColor,
//                           borderColor: field.borderColor,
//                           color: field.textColor,
//                         }}
//                       >
//                         <InlineStack align="start" gap="500">
//                           <Thumbnail
//                             source="https://placedog.net/100/100"
//                             alt="Free Gift"
//                             size="large"
//                           />
//                           <BlockStack gap="200">
//                             <Text
//                               variant="headingMd"
//                               style={{ color: field.textColor }}
//                             >
//                               {field.giftName || "Free Gift: Carrying Case"}
//                             </Text>
//                             <InlineStack gap="200">
//                               <Text
//                                 variant="bodySm"
//                                 style={{ color: field.textColor }}
//                               >
//                                 {field.giftDescription || "With any purchase"}
//                               </Text>
//                             </InlineStack>
//                           </BlockStack>
//                         </InlineStack>
//                       </Card>
//                     );
//                   }

//                   // Input fields (Text, Email, Tel, Textarea)
//                   if (
//                     [
//                       "text",
//                       "email",
//                       "phone",
//                       "textarea",
//                       "dropdown",
//                       "checkbox",
//                       "radio",
//                     ].includes(field.subtitle)
//                   ) {
//                     return (
//                       <div
//                         key={field.id}
//                         style={{
//                           width:
//                             field.width === "full"
//                               ? "100%"
//                               : field.width === "half"
//                                 ? "50%"
//                                 : "33%",
//                           marginBottom: "12px",
//                         }}
//                       >
//                         <label
//                           htmlFor={`field-${field.id}`}
//                           style={{
//                             display: "block",
//                             marginBottom: "4px",
//                             fontWeight: 500,
//                             color: field.textColor,
//                           }}
//                         >
//                           {field.title}
//                           {field.required && "*"}
//                         </label>

//                         {field.subtitle === "textarea" ? (
//                           <textarea
//                             id={`field-${field.id}`}
//                             placeholder={field.placeholder}
//                             required={field.required}
//                             style={{
//                               width: "100%",
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               borderRadius: "8px",
//                               padding: "8px",
//                               resize: "vertical",
//                             }}
//                           />
//                         ) : field.subtitle === "dropdown" ? (
//                           <select
//                             id={`field-${field.id}`}
//                             required={field.required}
//                             style={{
//                               width: "100%",
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               borderRadius: "8px",
//                               padding: "8px",
//                             }}
//                           >
//                             <option value="">
//                               {field.placeholder || "Select an option"}
//                             </option>
//                             <option value="option1">Option 1</option>
//                             <option value="option2">Option 2</option>
//                             <option value="option3">Option 3</option>
//                           </select>
//                         ) : field.subtitle === "checkbox" ? (
//                           <div
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: "8px",
//                             }}
//                           >
//                             <input
//                               type="checkbox"
//                               id={`field-${field.id}`}
//                               required={field.required}
//                               style={{
//                                 backgroundColor: field.bgColor,
//                                 border: `1px solid ${field.borderColor}`,
//                                 color: field.textColor,
//                               }}
//                             />
//                             <label
//                               htmlFor={`field-${field.id}`}
//                               style={{ color: field.textColor }}
//                             >
//                               {field.placeholder || "Check this box"}
//                             </label>
//                           </div>
//                         ) : field.subtitle === "radio" ? (
//                           <div
//                             style={{
//                               display: "flex",
//                               flexDirection: "column",
//                               gap: "8px",
//                             }}
//                           >
//                             {["Option 1", "Option 2", "Option 3"].map(
//                               (option, index) => (
//                                 <div
//                                   key={index}
//                                   style={{
//                                     display: "flex",
//                                     alignItems: "center",
//                                     gap: "8px",
//                                   }}
//                                 >
//                                   <input
//                                     type="radio"
//                                     id={`field-${field.id}-${index}`}
//                                     name={`field-${field.id}`}
//                                     value={option
//                                       .toLowerCase()
//                                       .replace(" ", "-")}
//                                     required={field.required}
//                                     style={{
//                                       backgroundColor: field.bgColor,
//                                       border: `1px solid ${field.borderColor}`,
//                                       color: field.textColor,
//                                     }}
//                                   />
//                                   <label
//                                     htmlFor={`field-${field.id}-${index}`}
//                                     style={{ color: field.textColor }}
//                                   >
//                                     {option}
//                                   </label>
//                                 </div>
//                               ),
//                             )}
//                           </div>
//                         ) : (
//                           <input
//                             id={`field-${field.id}`}
//                             type={
//                               field.subtitle === "email"
//                                 ? "email"
//                                 : field.subtitle === "phone"
//                                   ? "tel"
//                                   : "text"
//                             }
//                             placeholder={field.placeholder}
//                             required={field.required}
//                             style={{
//                               width: "100%",
//                               backgroundColor: field.bgColor,
//                               border: `1px solid ${field.borderColor}`,
//                               color: field.textColor,
//                               borderRadius: "8px",
//                               padding: "8px",
//                             }}
//                           />
//                         )}
//                       </div>
//                     );
//                   }

//                   return null;
//                 })}

//                 {/* Place Order Button */}
//                 <button
//                   onClick={() => alert("Order Placed!")}
//                   style={{
//                     backgroundColor: formSettings.primaryColor,
//                     width: "100%",
//                     borderRadius: "10px",
//                     height: "40px",
//                     color: "#ffffff",
//                     fontWeight: "bold",
//                     border: "none",
//                     cursor: "pointer",
//                     marginTop: "20px",
//                   }}
//                 >
//                   {formSettings.buttonText}
//                 </button>
//                 {/* <button>gvdcvdgavcgdvcg</button> */}
//               </BlockStack>
//             </Card>
//           </Box>
//         </InlineStack>
//       </Box>

//       {/* <SaveBar id="my-save-bar">
//         <button variant="primary" onClick={handleSave}></button>
//         <button onClick={handleDiscard}></button>
//       </SaveBar> */}
//     </Page>
//   );
// }














































// import { useEffect } from "react";
// import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
// import { useFetcher } from "@remix-run/react";
// import {
//   Page,
//   Layout,
//   Text,
//   Card,
//   Button,
//   BlockStack,
//   Box,
//   List,
//   Link,
//   InlineStack,
// } from "@shopify/polaris";
// import { TitleBar, useAppBridge } from "@shopify/app-bridge-react";
// import { authenticate } from "../shopify.server";

// export const loader = async ({ request }: LoaderFunctionArgs) => {
//   await authenticate.admin(request);

//   return null;
// };

// export const action = async ({ request }: ActionFunctionArgs) => {
//   const { admin } = await authenticate.admin(request);
//   const color = ["Red", "Orange", "Yellow", "Green"][
//     Math.floor(Math.random() * 4)
//   ];
//   const response = await admin.graphql(
//     `#graphql
//       mutation populateProduct($product: ProductCreateInput!) {
//         productCreate(product: $product) {
//           product {
//             id
//             title
//             handle
//             status
//             variants(first: 10) {
//               edges {
//                 node {
//                   id
//                   price
//                   barcode
//                   createdAt
//                 }
//               }
//             }
//           }
//         }
//       }`,
//     {
//       variables: {
//         product: {
//           title: `${color} Snowboard`,
//         },
//       },
//     },
//   );
//   const responseJson = await response.json();

//   const product = responseJson.data!.productCreate!.product!;
//   const variantId = product.variants.edges[0]!.node!.id!;

//   const variantResponse = await admin.graphql(
//     `#graphql
//     mutation shopifyRemixTemplateUpdateVariant($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
//       productVariantsBulkUpdate(productId: $productId, variants: $variants) {
//         productVariants {
//           id
//           price
//           barcode
//           createdAt
//         }
//       }
//     }`,
//     {
//       variables: {
//         productId: product.id,
//         variants: [{ id: variantId, price: "100.00" }],
//       },
//     },
//   );

//   const variantResponseJson = await variantResponse.json();

//   return {
//     product: responseJson!.data!.productCreate!.product,
//     variant:
//       variantResponseJson!.data!.productVariantsBulkUpdate!.productVariants,
//   };
// };

// export default function Index() {
//   const fetcher = useFetcher<typeof action>();

//   const shopify = useAppBridge();
//   const isLoading =
//     ["loading", "submitting"].includes(fetcher.state) &&
//     fetcher.formMethod === "POST";
//   const productId = fetcher.data?.product?.id.replace(
//     "gid://shopify/Product/",
//     "",
//   );

//   useEffect(() => {
//     if (productId) {
//       shopify.toast.show("Product created");
//     }
//   }, [productId, shopify]);
//   const generateProduct = () => fetcher.submit({}, { method: "POST" });

//   return (
//     <Page>
//       <TitleBar title="Remix app template">
//         <button variant="primary" onClick={generateProduct}>
//           Generate a product
//         </button>
//       </TitleBar>
//       <BlockStack gap="500">
//         <Layout>
//           <Layout.Section>
//             <Card>
//               <BlockStack gap="500">
//                 <BlockStack gap="200">
//                   <Text as="h2" variant="headingMd">
//                     Congrats on creating a new Shopify app 🎉
//                   </Text>
//                   <Text variant="bodyMd" as="p">
//                     This embedded app template uses{" "}
//                     <Link
//                       url="https://shopify.dev/docs/apps/tools/app-bridge"
//                       target="_blank"
//                       removeUnderline
//                     >
//                       App Bridge
//                     </Link>{" "}
//                     interface examples like an{" "}
//                     <Link url="/app/UpsellForm" removeUnderline>
//                       uspell page in the app nav
//                     </Link>
//                     , as well as an{" "}
//                     <Link
//                       url="https://shopify.dev/docs/api/admin-graphql"
//                       target="_blank"
//                       removeUnderline
//                     >
//                       Admin GraphQL
//                     </Link>{" "}
//                     mutation demo, to provide a starting point for app
//                     development.
//                   </Text>
//                 </BlockStack>
//                 <BlockStack gap="200">
//                   <Text as="h3" variant="headingMd">
//                     Get started with products
//                   </Text>
//                   <Text as="p" variant="bodyMd">
//                     Generate a product with GraphQL and get the JSON output for
//                     that product. Learn more about the{" "}
//                     <Link
//                       url="https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreate"
//                       target="_blank"
//                       removeUnderline
//                     >
//                       productCreate
//                     </Link>{" "}
//                     mutation in our API references.
//                   </Text>
//                 </BlockStack>
//                 <InlineStack gap="300">
//                   <Button loading={isLoading} onClick={generateProduct}>
//                     Generate a product
//                   </Button>
//                   {fetcher.data?.product && (
//                     <Button
//                       url={`shopify:admin/products/${productId}`}
//                       target="_blank"
//                       variant="plain"
//                     >
//                       View product
//                     </Button>
//                   )}
//                 </InlineStack>
//                 {fetcher.data?.product && (
//                   <>
//                     <Text as="h3" variant="headingMd">
//                       {" "}
//                       productCreate mutation
//                     </Text>
//                     <Box
//                       padding="400"
//                       background="bg-surface-active"
//                       borderWidth="025"
//                       borderRadius="200"
//                       borderColor="border"
//                       overflowX="scroll"
//                     >
//                       <pre style={{ margin: 0 }}>
//                         <code>
//                           {JSON.stringify(fetcher.data.product, null, 2)}
//                         </code>
//                       </pre>
//                     </Box>
//                     <Text as="h3" variant="headingMd">
//                       {" "}
//                       productVariantsBulkUpdate mutation
//                     </Text>
//                     <Box
//                       padding="400"
//                       background="bg-surface-active"
//                       borderWidth="025"
//                       borderRadius="200"
//                       borderColor="border"
//                       overflowX="scroll"
//                     >
//                       <pre style={{ margin: 0 }}>
//                         <code>
//                           {JSON.stringify(fetcher.data.variant, null, 2)}
//                         </code>
//                       </pre>
//                     </Box>
//                   </>
//                 )}
//               </BlockStack>
//             </Card>
//           </Layout.Section>
//           <Layout.Section variant="oneThird">
//             <BlockStack gap="500">
//               <Card>
//                 <BlockStack gap="200">
//                   <Text as="h2" variant="headingMd">
//                     App template specs
//                   </Text>
//                   <BlockStack gap="200">
//                     <InlineStack align="space-between">
//                       <Text as="span" variant="bodyMd">
//                         Framework
//                       </Text>
//                       <Link
//                         url="https://remix.run"
//                         target="_blank"
//                         removeUnderline
//                       >
//                         Remix
//                       </Link>
//                     </InlineStack>
//                     <InlineStack align="space-between">
//                       <Text as="span" variant="bodyMd">
//                         Database
//                       </Text>
//                       <Link
//                         url="https://www.prisma.io/"
//                         target="_blank"
//                         removeUnderline
//                       >
//                         Prisma
//                       </Link>
//                     </InlineStack>
//                     <InlineStack align="space-between">
//                       <Text as="span" variant="bodyMd">
//                         Interface
//                       </Text>
//                       <span>
//                         <Link
//                           url="https://polaris.shopify.com"
//                           target="_blank"
//                           removeUnderline
//                         >
//                           Polaris
//                         </Link>
//                         {", "}
//                         <Link
//                           url="https://shopify.dev/docs/apps/tools/app-bridge"
//                           target="_blank"
//                           removeUnderline
//                         >
//                           App Bridge
//                         </Link>
//                       </span>
//                     </InlineStack>
//                     <InlineStack align="space-between">
//                       <Text as="span" variant="bodyMd">
//                         API
//                       </Text>
//                       <Link
//                         url="https://shopify.dev/docs/api/admin-graphql"
//                         target="_blank"
//                         removeUnderline
//                       >
//                         GraphQL API
//                       </Link>
//                     </InlineStack>
//                   </BlockStack>
//                 </BlockStack>
//               </Card>
//               <Card>
//                 <BlockStack gap="200">
//                   <Text as="h2" variant="headingMd">
//                     Next steps
//                   </Text>
//                   <List>
//                     <List.Item>
//                       Build an{" "}
//                       <Link
//                         url="https://shopify.dev/docs/apps/getting-started/build-app-example"
//                         target="_blank"
//                         removeUnderline
//                       >
//                         {" "}
//                         example app
//                       </Link>{" "}
//                       to get started
//                     </List.Item>
//                     <List.Item>
//                       Explore Shopify’s API with{" "}
//                       <Link
//                         url="https://shopify.dev/docs/apps/tools/graphiql-admin-api"
//                         target="_blank"
//                         removeUnderline
//                       >
//                         GraphiQL
//                       </Link>
//                     </List.Item>
//                   </List>
//                 </BlockStack>
//               </Card>
//             </BlockStack>
//           </Layout.Section>
//         </Layout>
//       </BlockStack>
//     </Page>
//   );
// }