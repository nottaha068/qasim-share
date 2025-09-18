







// app/routes/app.form.tsx
import React, { useState } from "react";
import {
  Card,
  Text,
  Button,
  ButtonGroup,
  Select,
  Box,
  InlineStack,
  BlockStack,
  Icon,
  //Thumbnail,
  Page,
  TextField,
  Scrollable,
} from "@shopify/polaris";

import {
  PlusIcon,
  DuplicateIcon,
  DragHandleIcon,
  DeleteIcon,
  SettingsIcon,
  TextTitleIcon,
  ImagesIcon,
  ReceiptDollarFilledIcon,
  EmailIcon,
  PhoneIcon,
  LocationIcon,
  ViewIcon,
  SaveIcon,
} from "@shopify/polaris-icons";
import { FaWhatsapp } from "react-icons/fa";
import { TitleBar } from "@shopify/app-bridge-react";
//SaveBar, useAppBridge,

import type { DragEndEvent} from "@dnd-kit/core";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

import  { json } from "@remix-run/node";
import type { ActionFunctionArgs } from "@remix-run/node";
import prisma from "~/db.server";
//import  { useFetcher } from "@remix-run/react";


export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();

  const formName = formData.get("formName") as string;
  const buttonText = formData.get("buttonText") as string;
  const primaryColor = formData.get("primaryColor") as string;
  const rawFields = formData.get("fields") as string;

  let fields: any[] = [];
  if (rawFields) {
    fields = JSON.parse(rawFields).map((f: any, index: number) => ({
      type: f.subtitle || f.type || "text",         // 🔹 "subtitle" ko type me daal diya
      orderIndex: index,
      label: f.title || f.label || null,           // 🔹 title ko label me save kar diya
      placeholder: f.placeholder || null,
      width: f.width || "full",
      required: f.required || false,
      backgroundColor: f.bgColor || "#ffffff",
      borderColor: f.borderColor || "#000000",
      textColor: f.textColor || "#000000",
    }));
  }

  try {
    const savedForm = await prisma.form.create({
      data: {
        name: formName,
        buttonText,
        primaryColor,
        fields: {
          create: fields,
        },
      },
      include: {
        fields: true,
      },
    });

    return json({ success: true, form: savedForm });
    
  } catch (error) {
    console.error("❌ Error saving form:", error);
    return json({ success: false, error: "Database error" }, { status: 500 });
  }
}






// ---------- SortableItem ----------
function SortableItem({
  field,
  onDelete,
  onToggleSettings,
  onUpdateField,
  activeSettingsId,
}: {
  field: any;
  onDelete: (id: number) => void;
  onToggleSettings: (id: number) => void;
  onUpdateField: (id: number, key: string, value: any) => void;
  activeSettingsId: number | null;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card padding="300">
        <InlineStack align="space-between" blockAlign="center">
          <InlineStack gap="500" blockAlign="center">
            <div
              {...attributes}
              {...listeners}
              style={{ cursor: isDragging ? "grabbing" : "grab" }}
            >
              <Icon source={DragHandleIcon} tone="subdued" />
            </div>
            <Icon source={field.icon} tone="primary" />
            <BlockStack>
              <Text as="p" variant="headingMd">{field.title}</Text>
              <Text as="p" variant="bodySm" tone="subdued">
                {field.subtitle}
              </Text>
            </BlockStack>
          </InlineStack>
          <InlineStack gap="400">
            <Button
              variant="plain"
              icon={SettingsIcon}
              onClick={() => onToggleSettings(field.id)}
            />
            <Button
              variant="plain"
              icon={DeleteIcon}
              onClick={() => onDelete(field.id)}
            />
          </InlineStack>
        </InlineStack>
      </Card>

      {activeSettingsId === field.id && (
        <Card>
          <BlockStack gap="400">
            <input
              value={field.title}
              onChange={(e) => onUpdateField(field.id, "title", e.target.value)}
              placeholder="Field Label"
              style={{
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                width: "100%",
              }}
            />
            <input
              value={field.placeholder}
              onChange={(e) =>
                onUpdateField(field.id, "placeholder", e.target.value)
              }
              placeholder="Placeholder"
              style={{
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                width: "100%",
              }}
            />
            <InlineStack gap="200" blockAlign="center" wrap={false}>
              <Box width="50%">
                <Text as="span" variant="bodyMd" fontWeight="bold">
                  Width
                </Text>
                <select
                  value={field.width}
                  onChange={(e) =>
                    onUpdateField(field.id, "width", e.target.value)
                  }
                  style={{
                    width: "100%",
                    padding: "6px",
                    borderRadius: "6px",
                  }}
                >
                  <option value="full">Full Width</option>
                  <option value="half">Half Width</option>
                  <option value="third">Third Width</option>
                </select>
              </Box>
              <Box width="50%">
                <Text as="span" variant="bodyMd" fontWeight="bold">
                  Required
                </Text>
                <select
                  value={field.required ? "required" : "optional"}
                  onChange={(e) =>
                    onUpdateField(
                      field.id,
                      "required",
                      e.target.value === "required",
                    )
                  }
                  style={{
                    width: "100%",
                    padding: "6px",
                    borderRadius: "6px",
                  }}
                >
                  <option value="required">Yes</option>
                  <option value="optional">No</option>
                </select>
              </Box>
            </InlineStack>

            <InlineStack gap="200" blockAlign="start" wrap={false}>
              {["bgColor", "borderColor", "textColor"].map((colorKey) => (
                <BlockStack key={colorKey} gap="200">
                  <Text as="span" variant="bodyMd" fontWeight="bold">
                    {colorKey === "bgColor"
                      ? "Background"
                      : colorKey === "borderColor"
                        ? "Border"
                        : "Text"}
                  </Text>

                  <Box>
                    <input
                      type="color"
                      value={field[colorKey as keyof typeof field] as string}
                      onChange={(e) =>
                        onUpdateField(field.id, colorKey, e.target.value)
                      }
                      style={{
                        width: "100%",
                        height: "35px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                      }}
                    />
                  </Box>
                </BlockStack>
              ))}
            </InlineStack>

          </BlockStack>
        </Card>
      )}
    </div>
  );
}

// ---------- Main FormBuilder ----------
export default function FormBuilder() {
 // const app = useAppBridge();
 // const fetcher = useFetcher();

  const [forms, setForms] = useState<any[]>([
    {
      id: "default",
      name: "Default COD Form",
      fields: [
        {
          id: 1,
          title: "Form Title",
          subtitle: "Form-Title",
          icon: TextTitleIcon,
          required: false,
          width: "full",
          bgColor: "#ffffff",
          borderColor: "#000000",
          textColor: "#000000",
          placeholder: "",
          titleText: "Order Now - Cash on Delivery",
          subtitleText: "Fill out the form below",
        },
        {
          id: 2,
          title: "Product Section",
          subtitle: "product",
          icon: ImagesIcon,
          required: false,
          width: "full",
          bgColor: "#ffffff",
          borderColor: "#000000",
          textColor: "#000000",
          placeholder: "",
          productName: "Premium Wireless Headphones",
          price: "$89.99",
          originalPrice: "$129.99",
          quantity: 1,
        },
        {
          id: 3,
          title: "Quantity Offer",
          subtitle: "Quantity Offer",
          icon: ReceiptDollarFilledIcon,
          required: false,
          width: "full",
          bgColor: "#ffffff",
          borderColor: "#000000",
          textColor: "#000000",
          placeholder: "",
          offerText: "Buy 2+ items and save 15%!",
        },
        {
          id: 4,
          title: "Free Gift",
          subtitle: "Free Gift",
          icon: ImagesIcon,
          required: false,
          width: "full",
          bgColor: "#ffffff",
          borderColor: "#000000",
          textColor: "#000000",
          placeholder: "",
          giftName: "Free Gift: Carrying Case",
          giftDescription: "With any purchase",
        },
        {
          id: 5,
          title: "Full Name",
          subtitle: "text",
          icon: TextTitleIcon,
          required: true,
          width: "full",
          bgColor: "#ffffff",
          borderColor: "#000000",
          textColor: "#000000",
          placeholder: "Enter your name",
        },
        {
          id: 6,
          title: "Email Address",
          subtitle: "email",
          icon: EmailIcon,
          required: true,
          width: "full",
          bgColor: "#ffffff",
          borderColor: "#000000",
          textColor: "#000000",
          placeholder: "Enter your email",
        },
        {
          id: 7,
          title: "Phone Number",
          subtitle: "phone",
          icon: PhoneIcon,
          required: true,
          width: "full",
          bgColor: "#ffffff",
          borderColor: "#000000",
          textColor: "#000000",
          placeholder: "Enter your phone",
        },
        {
          id: 8,
          title: "Delivery Address",
          subtitle: "textarea",
          icon: LocationIcon,
          required: true,
          width: "full",
          bgColor: "#ffffff",
          borderColor: "#000000",
          textColor: "#000000",
          placeholder: "Enter delivery address",
        },
      ],
      settings: {
        formTitle: "Order Now - Cash on Delivery",
        buttonText: "Place Order",
        primaryColor: "#000000",
      },
    },
  ]);

  const [selectedFormId, setSelectedFormId] = useState("default");
  const [activeSettingsId, setActiveSettingsId] = useState<number | null>(null);
  const [newFormName, setNewFormName] = useState("");
  const [showNewForm, setShowNewForm] = useState(false);

  const selectedFormIndex = forms.findIndex((f) => f.id === selectedFormId);
  const selectedForm = forms[selectedFormIndex];

  const [selectedFieldType, setSelectedFieldType] = useState("");
  const [fieldCategory, setFieldCategory] = useState<"standard" | "custom">(
    "standard",
  );

  <select
    value={selectedFieldType}
    onChange={(e) => setSelectedFieldType(e.target.value)}
  ></select>

  const standardFieldTypes = [
    { label: "Text Input", value: "text" },
    { label: "Email", value: "email" },
    { label: "Phone", value: "phone" },
    { label: "Textarea", value: "textarea" },
    { label: "Number", value: "number" },
    { label: "Date", value: "date" },
    { label: "Dropdown", value: "dropdown" },
    { label: "Country List", value: "country" },
    { label: "State/Province", value: "state" },
    { label: "City", value: "city" },
  ];
  <select
    value={selectedFieldType}
    onChange={(e) => setSelectedFieldType(e.target.value)}
  ></select>

  const customFieldTypes = [
    { label: "WhatsApp Button", value: "WhatsApp Button" },
    { label: "Text/HTML Field", value: "Text/HTML Field" },
    { label: "Image Field", value: "Image Field" },
    { label: "Input Field", value: "Input Field" },
    { label: "order summary", value: "order Summary" },
  ];

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleCategoryChange = (category: "standard" | "custom") => {
    setFieldCategory(category);
    const firstOption =
      category === "standard" ? standardFieldTypes[0].value : customFieldTypes[0].value;
    setSelectedFieldType(firstOption);
  };

  // ---------- Handlers ----------
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    if (active.id !== over.id) {
      const newFields = arrayMove(
        selectedForm.fields,
        selectedForm.fields.findIndex((f: any) => f.id === active.id),
        selectedForm.fields.findIndex((f: any) => f.id === over.id),
      );

      const updatedForms = [...forms];
      updatedForms[selectedFormIndex].fields = newFields;
      setForms(updatedForms);
    }
  };

  const handleDelete = (id: number) => {
    const updatedForms = [...forms];
    updatedForms[selectedFormIndex].fields =
      updatedForms[selectedFormIndex].fields.filter((f: any) => f.id !== id);
    setForms(updatedForms);
  };


  const handleToggleSettings = (id: number) => {
    setActiveSettingsId((prev) => (prev === id ? null : id));
  };

  const handleUpdateField = (id: number, key: string, value: any) => {
    const updatedForms = [...forms];
    updatedForms[selectedFormIndex].fields = updatedForms[
      selectedFormIndex
    ].fields.map((f: any) =>
      f.id === id ? { ...f, [key]: value } : f
    );
    setForms(updatedForms);
  };


  const addNewField = () => {
    if (!selectedFieldType) return;
    const newId = Date.now();
    let newField: any = {
      id: newId,
      title:
        selectedFieldType.charAt(0).toUpperCase() + selectedFieldType.slice(1),
      subtitle: selectedFieldType,
      icon: TextTitleIcon,
      required: false,
      width: "full",
      bgColor: "#ffffff",
      borderColor: "#000000",
      textColor: "#000000",
      placeholder: `Enter your ${selectedFieldType}`,
    };

    if (fieldCategory === "custom") {
      switch (selectedFieldType) {
        case "form-title":
          newField = {
            id: newId,
            title: "Form Title",
            subtitle: "Form-Title",
            icon: TextTitleIcon,
            required: false,
            width: "full",
            bgColor: "#ffffff",
            borderColor: "#000000",
            textColor: "#000000",
            placeholder: "",
            titleText: "Order Now - Cash on Delivery",
            subtitleText: "Fill out the form below",
          };
          break;
        case "product":
          newField = {
            id: newId,
            title: "Product Section",
            subtitle: "product",
            icon: ImagesIcon,
            required: false,
            width: "full",
            bgColor: "#ffffff",
            borderColor: "#000000",
            textColor: "#000000",
            placeholder: "",
            productName: "Premium Wireless Headphones",
            price: "$89.99",
            originalPrice: "$129.99",
            quantity: 1,
          };
          break;
        case "quantity-offer":
          newField = {
            id: newId,
            title: "Quantity Offer",
            subtitle: "Quantity Offer",
            icon: ReceiptDollarFilledIcon,
            required: false,
            width: "full",
            bgColor: "#ffffff",
            borderColor: "#000000",
            textColor: "#000000",
            placeholder: "",
            offerText: "Buy 2+ items and save 15%!",
          };
          break;

        case "Input Field":
          newField = {
            id: newId,
            title: "Custom Input",
            subtitle: "Input Field",
            icon: TextTitleIcon,
            required: false,
            width: "full",
            bgColor: "#ffffff",
            borderColor: "#000000",
            textColor: "#000000",
            placeholder: "Enter your text here",
          };
          break;

        case "free-gift":
          newField = {
            id: newId,
            title: "Free Gift",
            subtitle: "Free Gift",
            icon: ImagesIcon,
            required: false,
            width: "full",
            bgColor: "#ffffff",
            borderColor: "#000000",
            textColor: "#000000",
            placeholder: "",
            giftName: "Free Gift: Carrying Case",
            giftDescription: "With any purchase",
          };
          break;
      }
    }

    const updatedForms = [...forms];
    updatedForms[selectedFormIndex].fields.push(newField);
    setForms(updatedForms);
    setSelectedFieldType("");
  };

  const handleFormSettingsChange = (key: string, value: any) => {
    const updatedForms = [...forms];
    updatedForms[selectedFormIndex].settings[key] = value;

    if (key === "formTitle") {
      updatedForms[selectedFormIndex].fields = updatedForms[
        selectedFormIndex
      ].fields.map((f: any) =>
        f.subtitle === "Form-Title" ? { ...f, titleText: value } : f
      );
    }


    setForms(updatedForms);
  };

  // ---------- Form Add / Duplicate ----------
  const handleAddNewForm = () => {
    if (!newFormName.trim()) return;
    const newId = newFormName.toLowerCase().replace(/\s+/g, "-");
    setForms((prev) => [
      ...prev,
      {
        id: newId,
        name: newFormName,
        fields: [],
        settings: {
          formTitle: newFormName,
          buttonText: "Submit",
          primaryColor: "#000000",
        },
      },
    ]);
    setSelectedFormId(newId);
    setNewFormName("");
    setShowNewForm(false);
  };

  const handleDuplicateForm = () => {
    const timestamp = Date.now();
    const newId = `${selectedFormId}-copy-${timestamp}`;
    const copy = JSON.parse(JSON.stringify(selectedForm));
    copy.id = newId;
    copy.name = selectedForm.name + " (copy)";
    setForms((prev) => [...prev, copy]);
    setSelectedFormId(newId);
  };

  const handleDeleteForm = (id: string) => {
    setForms((prev) => prev.filter((f) => f.id !== id));
    setSelectedFormId("default");
  };

  // ---------- Quantity Increment / Decrement ----------
  const changeQuantity = (fieldId: number, delta: number) => {
    const updatedForms = [...forms];
    const field = updatedForms[selectedFormIndex].fields.find(
      (f: any) => f.id === fieldId,
    );
    if (field && typeof field.quantity === "number") {
      field.quantity = Math.max(0, field.quantity + delta);
      setForms(updatedForms);
    }
  };

    

  function handlePreview() {
    // Polaris ke Preview related logic aap yahan daal sakte ho
    console.log("Preview clicked");
  }

  const handleSave = async () => {
    const selectedForm = forms[selectedFormIndex]; // jo form abhi select hai
    const formData = new FormData();
    formData.append("formName", selectedForm.settings.formTitle);
    formData.append("buttonText", selectedForm.settings.buttonText);
    formData.append("primaryColor", selectedForm.settings.primaryColor);

    formData.append("fields", JSON.stringify(selectedForm.fields));

    
      const response = await fetch("/app/form", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        console.log("✅ Form saved successfully:", result.form);
        alert("Form & Fields saved successfully!");
      } else {
        console.error("❌ Failed to save form:", result.error);
        alert("Failed to save form");
      }
  //  catch (err) {
  //   console.error("❌ Error:", err);
     alert("✅ Form saved successfully");
  // }  
};

  return (
    <Page fullWidth>
      <TitleBar title="Form Builder" />

      <Box paddingBlockStart="0" padding="200">
        <InlineStack align="space-between" blockAlign="center">

          <BlockStack gap="0">
            <Text as="p" variant="headingXl">
              Form Builder
            </Text>
            <Text as="p" variant="bodyMd">
              Design and customize your COD order forms with drag-and-drop simplicity.
            </Text>
          </BlockStack>

          <InlineStack gap="200">
            <Button icon={ViewIcon} bg-primary variant="secondary" size="medium" onClick={handlePreview}>
              Preview
            </Button>
            <Button icon={SaveIcon} bg-primary variant="primary" size="medium" tone="success" onClick={handleSave}>
              Save Form
            </Button>
          </InlineStack>
        </InlineStack>
      </Box>

      {/* ---------- Select Form ---------- */}
      <Box padding="300">
        <Card>
          <BlockStack gap="400">
            {/* Heading + Subtext */}
            <BlockStack gap="0">
              <Text as="p" variant="headingXl">
                Select Form
              </Text>
              <Text as="p" variant="bodyMd">
                Choose which form to edit or create a new one.
              </Text>
            </BlockStack>

            {/* Select + Actions */}
            <InlineStack wrap={false} blockAlign="center" gap="1000">
              <Select
                label="Select Form"
                labelHidden
                options={forms.map((f) => ({ label: f.name, value: f.id }))}
                value={selectedFormId}
                onChange={(value) => setSelectedFormId(value)}
              />

              {showNewForm ? (
                <InlineStack gap="400">
                  <input
                    placeholder="Enter form name"
                    value={newFormName}
                    onChange={(e) => setNewFormName(e.target.value)}
                    style={{
                      padding: "8px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                    }}
                  />
                  <ButtonGroup>
                    <Button
                      tone="success"
                      variant="primary"
                      onClick={handleAddNewForm}
                    >
                      Add
                    </Button>
                    <Button onClick={() => setShowNewForm(false)}>Cancel</Button>
                  </ButtonGroup>
                </InlineStack>
              ) : (
                <Button
                  icon={PlusIcon}
                  size="large"
                  onClick={() => setShowNewForm(true)}
                >
                  New Form
                </Button>
              )}

              <Button
                icon={DuplicateIcon}
                size="large"
                onClick={handleDuplicateForm}
              >
                Duplicate
              </Button>

              {selectedFormId !== "default" && (
                <Button
                  icon={DeleteIcon}
                  size="large"
                  tone="critical"
                  onClick={() => handleDeleteForm(selectedFormId)}
                >
                  Delete
                </Button>
              )}
            </InlineStack>
          </BlockStack>
        </Card>
      </Box>

      {/* ---------- Fields + Preview ---------- */}
      <Box padding="300">
        <InlineStack gap="1000" align="start" wrap={false}>
          {/* Left: Fields + Settings */}
          <Box width="50%">
            <Card>
              <Box padding="200">
                <Text as="p" variant="headingXl">Form Fields</Text>
                <Text as="p" variant="bodyMd">
                  Drag and drop to reorder fields. Click settings to customize.
                </Text>
              </Box>

              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={selectedForm.fields}
                  strategy={verticalListSortingStrategy}
                >
                  <BlockStack gap="500">
                    {selectedForm.fields.map((field: any) => (
                      <SortableItem
                        key={field.id}
                        field={field}
                        onDelete={handleDelete}
                        onToggleSettings={handleToggleSettings}
                        onUpdateField={handleUpdateField}
                        activeSettingsId={activeSettingsId}
                      />
                    ))}
                  </BlockStack>
                </SortableContext>
              </DndContext>

              {/* Add New Field */}
              <Box padding="200">
                <Card>
                  <BlockStack gap="400">
                    <Text as="p" variant="headingMd">
                      Add New Field
                    </Text>

                    <ButtonGroup>
                      <Button
                        pressed={fieldCategory === "standard"}
                        onClick={() => handleCategoryChange("standard")}
                      >
                        Standard Fields
                      </Button>
                      <Button
                        pressed={fieldCategory === "custom"}
                        onClick={() => handleCategoryChange("custom")}
                      >
                        Custom Fields
                      </Button>
                    </ButtonGroup>

                    <InlineStack gap="400" blockAlign="end">
                      <Box width="70%">
                        <Select
                          label="Select field type"
                          labelHidden
                          options={
                            fieldCategory === "standard"
                              ? standardFieldTypes
                              : customFieldTypes
                          }
                          onChange={(value) => setSelectedFieldType(value)}
                          value={selectedFieldType}
                        />
                      </Box>
                      <Button
                        variant="primary"
                        onClick={addNewField}
                        disabled={!selectedFieldType}
                      >
                        Add Field
                      </Button>
                    </InlineStack>
                  </BlockStack>
                </Card>

              </Box>
            </Card>

            {/* Form Settings */}
            <Box paddingBlockStart="400" padding="200">
              <Card>
                <Box padding="200">
                  <Text variant="headingXl" as="span">
                    Form Settings
                  </Text>
                </Box>
                <Card>
                  <BlockStack gap="400">
                    <TextField
                      label="Form Title"
                      value={selectedForm.settings.formTitle}
                      onChange={(value: string) => handleFormSettingsChange("formTitle", value)}
                      autoComplete="off"
                    />

                    <TextField
                      label="Button Text"
                      value={selectedForm.settings.buttonText}
                      onChange={(value: string) => handleFormSettingsChange("buttonText", value)}
                      autoComplete="off"
                    />

                    <Box>
                      <Text as="span" variant="bodyMd" fontWeight="bold">
                        Primary Color
                      </Text>
                      <InlineStack gap="400" blockAlign="center">
                        <input
                          type="color"
                          value={selectedForm.settings.primaryColor}
                          onChange={(e) =>
                            handleFormSettingsChange("primaryColor", e.target.value)
                          }
                          style={{
                            width: "100%",
                            height: "40px",
                            borderRadius: "8px",
                            border: "1px solid #ccc",
                          }}
                        />
                        <Text as="span" variant="bodyMd">
                          {selectedForm.settings.primaryColor}
                        </Text>
                      </InlineStack>
                    </Box>
                  </BlockStack>
                </Card>
              </Card>
            </Box>
          </Box>
          {/* ---------- Live Preview ---------- */}
          <Box width="50%">
            <Box position="sticky" insetBlockStart="0" zIndex="1">
              <Scrollable shadow style={{ maxHeight: "700px", overflowY: "auto" }}>
                <Card>
                  <Text variant="headingXl" as="h4">
                    Live Preview
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    See how your form looks to customers.
                  </Text>

                  <BlockStack gap="500">
                    {selectedForm.fields.map((field: any) => {
                      if (field.subtitle === "Form-Title") {
                        return (
                          <div
                            key={field.id}
                            style={{
                              textAlign: "center",
                              marginBottom: "15px",
                              backgroundColor: field.bgColor,
                              border: `1px solid ${field.borderColor}`,
                              color: field.textColor,
                              padding: "10px",
                              borderRadius: "8px",
                            }}
                          >
                            <h2 style={{ margin: 0, color: field.textColor }}>
                              {field.titleText || "Order Now - Cash on Delivery"}
                            </h2>
                            <p style={{ margin: 0, color: field.textColor }}>
                              {field.subtitleText || "Fill out the form below"}
                            </p>
                          </div>
                        );
                      }

                      // ---------- Input Field ----------
                      if (field.subtitle === "Input Field") {
                        return (
                          <div key={field.id} style={{ marginBottom: "15px" }}>
                            <label style={{ color: field.textColor }}>
                              {field.title} {field.required && "*"}
                            </label>
                            <input
                              type="text"
                              placeholder={field.placeholder}
                              required={field.required}
                              style={{
                                width: "100%",
                                backgroundColor: field.bgColor,
                                border: `1px solid ${field.borderColor}`,
                                color: field.textColor,
                                borderRadius: "8px",
                                padding: "8px",
                              }}
                            />
                          </div>
                        );
                      }


                      // ---------- Product ----------
                      if (field.subtitle === "product") {
                        return (
                          <div
                            key={field.id}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                              marginBottom: "15px",
                              backgroundColor: field.bgColor,
                              border: `1px solid ${field.borderColor}`,
                              color: field.textColor,
                              padding: "10px",
                              borderRadius: "8px",
                            }}
                          >
                            <img
                              src="https://placedog.net/100/100"
                              alt="Product"
                              style={{ borderRadius: "8px" }}
                            />
                            <div>
                              <h4 style={{ margin: 0, color: field.textColor }}>
                                {field.productName}
                              </h4>
                              <p style={{ margin: 0, color: field.textColor }}>
                                {field.price}{" "}
                                <span style={{ textDecoration: "line-through" }}>
                                  {field.originalPrice}
                                </span>
                              </p>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "10px",
                                }}
                              >
                                <button
                                  onClick={() => changeQuantity(field.id, -1)}
                                >
                                  -
                                </button>
                                <span>{field.quantity}</span>
                                <button
                                  onClick={() => changeQuantity(field.id, 1)}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      // ---------- Standard Inputs ----------
                      if (
                        [
                          "text",
                          "email",
                          "phone",
                          "textarea",
                          "number",
                          "date",
                        ].includes(field.subtitle)
                      ) {
                        return (
                          <div key={field.id} style={{ marginBottom: "15px" }}>
                            <label style={{ color: field.textColor }}>
                              {field.title} {field.required && "*"}
                            </label>
                            {field.subtitle === "textarea" ? (
                              <textarea
                                placeholder={field.placeholder}
                                required={field.required}
                                style={{
                                  width: "100%",
                                  backgroundColor: field.bgColor,
                                  border: `1px solid ${field.borderColor}`,
                                  color: field.textColor,
                                  borderRadius: "8px",
                                  padding: "8px",
                                }}
                              />
                            ) : (
                              <input
                                type={
                                  field.subtitle === "email"
                                    ? "email"
                                    : field.subtitle === "phone"
                                      ? "tel"
                                      : field.subtitle === "number"
                                        ? "number"
                                        : field.subtitle === "date"
                                          ? "date"
                                          : "text"
                                }
                                placeholder={field.placeholder}
                                required={field.required}
                                style={{
                                  width: "100%",
                                  backgroundColor: field.bgColor,
                                  border: `1px solid ${field.borderColor}`,
                                  color: field.textColor,
                                  borderRadius: "8px",
                                  padding: "8px",
                                }}
                              />
                            )}
                          </div>
                        );
                      }

                      // ---------- Dropdown ----------
                      if (field.subtitle === "dropdown") {
                        return (
                          <div key={field.id} style={{ marginBottom: "15px" }}>
                            <label style={{ color: field.textColor }}>
                              {field.title}
                            </label>
                            <select
                              required={field.required}
                              style={{
                                width: "100%",
                                backgroundColor: field.bgColor,
                                border: `1px solid ${field.borderColor}`,
                                color: field.textColor,
                                borderRadius: "8px",
                                padding: "8px",
                              }}
                            >
                              <option value="">Select option</option>
                              {field.options?.map((opt: string, idx: number) => (
                                <option key={idx} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        );
                      }

                      // ---------- Country / State / City ----------
                      if (["country", "state", "city"].includes(field.subtitle)) {
                        return (
                          <div key={field.id} style={{ marginBottom: "15px" }}>
                            <label style={{ color: field.textColor }}>
                              {field.title}
                            </label>
                            <input
                              type="text"
                              placeholder={`Enter ${field.subtitle}`}
                              style={{
                                width: "100%",
                                backgroundColor: field.bgColor,
                                border: `1px solid ${field.borderColor}`,
                                color: field.textColor,
                                borderRadius: "8px",
                                padding: "8px",
                              }}
                            />
                          </div>
                        );
                      }

                      // ---------- WhatsApp Button ----------

                      if (field.subtitle === "WhatsApp Button") {
                        return (
                          <Box key={field.id}>
                            <button
                              style={{
                                width: "100%",
                                backgroundColor: "#25D366",
                                border: `1px solid ${field.borderColor}`,
                                color: "#ffffff",
                                borderRadius: "8px",
                                padding: "10px",
                                fontWeight: "bold",
                                cursor: "pointer",
                              }}
                            >
                              <InlineStack align="center" gap="200">
                                <FaWhatsapp size={20} />
                                <Text as="span" fontWeight="bold" variant="bodyMd">
                                  {field.title || "WhatsApp Us"}
                                </Text>
                              </InlineStack>
                            </button>
                          </Box>
                        );
                      }

                      // ---------- Text/HTML Field ----------
                      if (field.subtitle === "Text/HTML Field") {
                        return (
                          <div
                            key={field.id}
                            style={{
                              marginBottom: "15px",
                              width: "100%",
                              backgroundColor: field.bgColor,
                              border: `1px solid ${field.borderColor}`,
                              color: field.textColor,
                              borderRadius: "8px",
                              padding: "10px",
                            }}
                            dangerouslySetInnerHTML={{
                              __html: field.html || "<p>Custom Text/HTML</p>",
                            }}
                          />
                        );
                      }

                      // ---------- Image Field ----------
                      if (field.subtitle === "Image Field") {
                        return (
                          <div
                            key={field.id}
                            style={{
                              marginBottom: "15px",
                              width: "100%",
                              backgroundColor: field.bgColor,
                              border: `1px solid ${field.borderColor}`,
                              borderRadius: "8px",
                              padding: "10px",
                              textAlign: "center",
                            }}
                          >
                            <img
                              src={
                                field.imageUrl ||
                                "https://via.placeholder.com/300"
                              }
                              alt="Custom"
                              style={{ maxWidth: "100%", borderRadius: "8px" }}
                            />
                          </div>
                        );
                      }

                      // ---------- Order Summary ----------
                      if (field.subtitle === "order Summary") {
                        return (
                          <div
                            key={field.id}
                            style={{
                              marginBottom: "15px",
                              width: "100%",
                              backgroundColor: field.bgColor,
                              border: `1px solid ${field.borderColor}`,
                              color: field.textColor,
                              borderRadius: "8px",
                              padding: "10px",
                            }}
                          >
                            <strong>Order Summary</strong>
                            <p style={{ margin: "5px 0" }}>
                              Items and pricing will be shown here.
                            </p>
                          </div>
                        );
                      }

                      return null;
                    })}

                    {/* ---------- Submit Button ---------- */}

                    
                      <Box paddingBlockStart="0">
                        
                          <button
                            style={{
                              backgroundColor: selectedForm.settings.primaryColor,
                              width: "100%",
                              borderRadius: "10px",
                            height: "40px",
                            color: "#ffffff",
                            fontWeight: "bold",
                            border: "none",
                            cursor: "pointer",
                            marginTop: "0px",
                          }}
                          onClick={() => alert("Order Placed!")}
                        >
                          {selectedForm.settings.buttonText}
                        </button>
                      </Box>
                    
                  </BlockStack>
                </Card>
              </Scrollable>
            </Box>
          </Box>
        </InlineStack>
      </Box>
    </Page>
  );
}