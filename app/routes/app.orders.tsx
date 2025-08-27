import {
  Card,
  Box,
  InlineStack,
  Text,
  TextField,
  Button,
  Select,
  Icon,
  DataTable,
  Badge,
  InlineGrid,
} from "@shopify/polaris";
import {
  CalendarIcon,
  FilterIcon,
  ExportIcon,
  ViewIcon,
} from "@shopify/polaris-icons";
import { useState } from "react";

export default function OrdersPage() {
  const [searchValue, setSearchValue] = useState("");
  const [status, setStatus] = useState("all");

  const statusOptions = [
    { label: "All Status", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Confirmed", value: "confirmed" },
    { label: "Shipped", value: "shipped" },
    { label: "Delivered", value: "delivered" },
    { label: "Cancelled", value: "cancelled" },
  ];

  // 🔹 Orders data
  const allOrders = [
    {
      id: "ORD-001",
      customer: { name: "Sarah Johnson", phone: "+1 (555) 123-4567" },
      status: "confirmed",
      payment: "COD",
      amount: "$299.99",
      items: "2 items",
      date: "1/15/2024",
    },
    {
      id: "ORD-002",
      customer: { name: "Mike Chen", phone: "+1 (555) 234-5678" },
      status: "pending",
      payment: "COD",
      amount: "$149.99",
      items: "1 item",
      date: "1/15/2024",
    },
    {
      id: "ORD-003",
      customer: { name: "Emily Davis", phone: "+1 (555) 345-6789" },
      status: "shipped",
      payment: "COD",
      amount: "$89.99",
      items: "1 item",
      date: "1/14/2024",
    },
    {
      id: "ORD-004",
      customer: { name: "James Wilson", phone: "+1 (555) 456-7890" },
      status: "delivered",
      payment: "Paid",
      amount: "$199.99",
      items: "3 items",
      date: "1/14/2024",
    },
    {
      id: "ORD-005",
      customer: { name: "Lisa Anderson", phone: "+1 (555) 567-8901" },
      status: "cancelled",
      payment: "COD",
      amount: "$79.99",
      items: "1 item",
      date: "1/13/2024",
    },
  ];

  // 🔹 Filter orders by dropdown
  const filteredOrders = allOrders.filter((order) => {
    if (status === "all") return true;
    return order.status.toLowerCase() === status.toLowerCase();
  });

  // 🔹 Counts for summary cards
  const counts = {
    pending: allOrders.filter((o) => o.status === "pending").length,
    confirmed: allOrders.filter((o) => o.status === "confirmed").length,
    shipped: allOrders.filter((o) => o.status === "shipped").length,
    delivered: allOrders.filter((o) => o.status === "delivered").length,
  };

  // 🔹 Convert to DataTable rows
  const rows = filteredOrders.map((order) => [
    <Text as="p" fontWeight="bold">
      {order.id}
    </Text>,
    <Customer name={order.customer.name} phone={order.customer.phone} />,
    <Badge
      tone={
        order.status === "pending"
          ? "attention"
          : order.status === "confirmed"
          ? "info-strong"
          : order.status === "shipped"
          ? "warning"
          : order.status === "delivered"
          ? "success"
          : "critical-strong"
      }
    >
      {order.status}
    </Badge>,
    <Badge tone={order.payment === "Paid" ? "success" : "read-only"}>
      {order.payment}
    </Badge>,
    order.amount,
    order.items,
    order.date,
    <Icon source={ViewIcon} />,
  ]);

  return (
    <Box padding="400">
      {/* Header */}
      <InlineStack align="space-between" blockAlign="center">
        <Box>
          <Text variant="headingXl" as="h1">
            Orders
          </Text>
          <Text as="p" tone="subdued">
            Manage and track all your COD orders in one place.
          </Text>
        </Box>
        <Box>
          <Button variant="primary" icon={ExportIcon}>
            Export to Google Sheets
          </Button>
        </Box>
      </InlineStack>

      {/* Search + Filter */}
      <Box paddingBlockStart="400">
        <Card>
          <Box padding="500">
            <InlineStack gap="1000" blockAlign="center">
              <Box minWidth="500px">
                <TextField
                  label=""
                  value={searchValue}
                  onChange={setSearchValue}
                  placeholder="Search orders, customers, phone..."
                  autoComplete="off"
                />
              </Box>

              <Select
                label=""
                options={statusOptions}
                value={status}
                onChange={setStatus}
              />
              <InlineStack gap="600">
                <Button icon={FilterIcon}>More Filters</Button>
              </InlineStack>
              <InlineStack gap="400">
                <Button icon={CalendarIcon}>Date Range</Button>
              </InlineStack>
            </InlineStack>
          </Box>
        </Card>
      </Box>

      {/* Orders Table */}
      <Box paddingBlockStart="400">
        <Card>
          <Box padding="400">
            <Text variant="headingLg" as="h2">
              Orders ({filteredOrders.length})
            </Text>
            <Text as="p" tone="subdued">
              Track and manage your cash on delivery orders
            </Text>
          </Box>
          <DataTable
            columnContentTypes={[
              "text",
              "text",
              "text",
              "text",
              "text",
              "text",
              "text",
              "text",
            ]}
            headings={[
              "Order ID",
              "Customer",
              "Status",
              "Payment",
              "Amount",
              "Items",
              "Date",
              "",
            ]}
            rows={rows}
          />
        </Card>
      </Box>

      {/* Summary Cards (bottom boxes) */}
      <Box paddingBlockStart="600">
        <InlineGrid columns={{ xs: 1, sm: 2, md: 4 }} gap="400">
          <SummaryCard count={counts.pending} label="Pending Orders" />
          <SummaryCard count={counts.confirmed} label="Confirmed" />
          <SummaryCard count={counts.shipped} label="Shipped" />
          <SummaryCard count={counts.delivered} label="Delivered" />
        </InlineGrid>
      </Box>
    </Box>
  );
}

// 🔹 Customer Cell
function Customer({ name, phone }: { name: string; phone: string }) {
  return (
    <Box>
      <Text as="p" fontWeight="bold">
        {name}
      </Text>
      <Text as="p" tone="subdued">
        {phone}
      </Text>
    </Box>
  );
}

// 🔹 Summary Card Component
function SummaryCard({ count, label }: { count: number; label: string }) {
  return (
    <Card>
      <Box padding="400">
        <InlineStack align="center" blockAlign="center" gap="200">
          <Text as="h2" variant="heading2xl">
            {count}
          </Text>
        </InlineStack>
        <InlineStack align="center" blockAlign="center" gap="200">
          <Text as="p" tone="subdued">
            {label}
          </Text>
        </InlineStack>
      </Box>
    </Card>
  );
}