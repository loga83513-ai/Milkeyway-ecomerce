"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Check, X, Pencil } from "lucide-react";

export default function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [productList, setProductList] = useState<any[]>([]);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // ✅ FETCH
  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products/all")
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) {
          console.error("API ERROR:", data);
          return;
        }

        setProductList(
          data.map((p: any) => ({
            ...p,
            name: p.product_name,
            visible: true,
          })),
        );
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ FILTER
  const filteredProducts = productList.filter(
    (product: any) =>
      (product.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.category || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()),
  );
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // ✅ APPROVE / REJECT
  const updateProductStatus = async (id: number, status: string) => {
    await fetch(`http://localhost:5000/api/products/status/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    toast.success(`Product ${status}`);
    fetchProducts();
  };

  // ✅ ADMIN EDIT + APPROVE
  const handleEditSave = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/products/admin-edit/${editingProduct.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            product_name: editingProduct.product_name,
            description: editingProduct.description,

            price: editingProduct.price,
            cost_price: editingProduct.cost_price,

            quantity: editingProduct.quantity,
            commission_margin: editingProduct.commission_margin,

            weight: editingProduct.weight,
            weight_unit: editingProduct.weight_unit,

            category_id: editingProduct.category_id, // ✅ ADD
            subcategory_id: editingProduct.subcategory_id, // ✅ ADD
          }),
        },
      );

      if (!res.ok) {
        throw new Error("API failed");
      }

      console.log("UPDATED COMMISSION:", editingProduct.commission_margin);

      toast.success("Updated & Approved ✅");
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      console.error("EDIT ERROR:", err);
      toast.error("Update failed ❌");
    }
  };
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Product Management</h1>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Products ({filteredProducts.length})</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-100 border-b">
                <tr>
                  <th className="px-3 py-2">ID</th>
                  <th className="px-3 py-2">CATEGORY ID </th>
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Image</th>
                  <th className="px-3 py-2">Category</th>
                  <th className="px-3 py-2">Supplier</th>
                  <th className="px-3 py-2">Measure</th>
                  <th className="px-3 py-2">Weight</th>
                  <th className="px-3 py-2">Cost Price</th>
                  <th className="px-3 py-2">Sell Price</th>
                  <th className="px-3 py-2">Quantity</th>
                  <th className="px-3 py-2">Commission</th>
                  <th className="px-3 py-2">PV</th>
                  <th className="px-3 py-2">Created Date</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((product: any) => {
                  const imageUrl = product.image_url
                    ? `http://localhost:5000/uploads/${product.image_url.split(",")[0]}`
                    : "https://via.placeholder.com/70?text=No+Image";
                  console.log("PRODUCT DATA:", product);

                  return (
                    <tr key={product.id} className="border-b hover:bg-slate-50">
                      <td className="px-3 py-2">{product.id}</td>
                      <td className="px-3 py-2">
                        {product.category} ({product.category_id})
                      </td>
                      <td className="px-3 py-2">
                        <div className="font-semibold">
                          {product.product_name || product.name || "Unnamed"}
                        </div>
                        <div className="text-xs text-slate-500">
                          {product.brand || "-"}
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <img
                          src={imageUrl}
                          alt={product.product_name}
                          className="h-12 w-12 object-cover rounded"
                        />
                      </td>

                      <td className="px-3 py-2">
                        {product.category || product.sub_category || "N/A"}
                      </td>
                      <td className="px-3 py-2">
                        {product.seller_name || "Unknown"}
                      </td>
                      <td className="px-3 py-2">
                        {product.measure || "Piece"}
                      </td>
                      <td className="px-3 py-2">
                        {product.weight || 0} {product.weight_unit || ""}
                      </td>

                      {/* ✅ ADD THIS */}
                      <td className="px-3 py-2">₹{product.cost_price || 0}</td>

                      <td className="px-3 py-2">₹{product.price || 0}</td>

                      {/* Quantity */}
                      <td className="px-3 py-2">{product.quantity || 0}</td>

                      {/* Commission */}
                      <td className="px-3 py-2 text-blue-600 font-semibold">
                        {product.commission_margin || 0}
                      </td>

                      {/* PV */}
                      <td className="px-3 py-2 text-pink-600 font-bold">
                        {Number(product.pv || 0).toFixed(2)}
                      </td>

                      {/* Quantity */}
                      {/* <td className="px-3 py-2">{product.quantity || 0}</td> */}
                      <td className="px-3 py-2">
                        {product.created_at
                          ? new Date(product.created_at).toLocaleDateString()
                          : "-"}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${product.status === "approved" ? "bg-green-100 text-green-700" : product.status === "rejected" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}
                        >
                          {product.status || "pending"}
                        </span>
                      </td>
                      <td className="px-3 py-2 flex gap-2">
                        {/* Approve */}
                        <button
                          className="p-2 bg-green-100 text-green-600 rounded hover:bg-green-200"
                          onClick={() =>
                            updateProductStatus(product.id, "approved")
                          }
                        >
                          <Check size={16} />
                        </button>

                        {/* Reject */}
                        <button
                          className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"
                          onClick={() =>
                            updateProductStatus(product.id, "rejected")
                          }
                        >
                          <X size={16} />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() =>
                            setEditingProduct({
                              id: product.id,
                              product_id: product.product_id,
                              product_name: product.product_name,
                              description: product.description,

                              price: product.price,
                              cost_price: product.cost_price,

                              quantity: product.quantity,
                              commission_margin: product.commission_margin,

                              weight: product.weight,
                              weight_unit: product.weight_unit,

                              brand: product.brand,

                              category_id: product.category_id,
                              subcategory_id: product.subcategory_id,

                              image_url: product.image_url,
                            })
                          }
                        >
                          <Pencil size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex justify-center items-center gap-3 mt-4">
            <button
              className="px-3 py-1 border rounded disabled:opacity-50"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Prev
            </button>

            <span className="text-sm">
              Page {currentPage} of {totalPages}
            </span>

            <button
              className="px-4 py-2 bg-[#9f2089] text-white rounded disabled:opacity-50"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next →
            </button>
          </div>
        </CardContent>
      </Card>

      {/* 🔥 EDIT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-[400px] space-y-3">
            <h2 className="text-lg font-bold">Edit Product</h2>

            {/* Product Name */}
            <Input
              placeholder="Product Name"
              value={editingProduct.product_name || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  product_name: e.target.value,
                })
              }
            />
            <Input
              value={editingProduct.category_id || ""}
              disabled
              className="bg-gray-100"
            />
            {/* Description */}
            <Input
              placeholder="Description"
              value={editingProduct.description || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  description: e.target.value,
                })
              }
            />

            {/* Price */}
            <Input
              type="number"
              placeholder="Price"
              value={editingProduct.price || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  price: Number(e.target.value), // ✅ இங்க தான் add பண்ணணும்
                })
              }
            />
            {/* Cost Price */}
            <Input
              type="number"
              placeholder="Cost Price"
              value={editingProduct.cost_price || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  cost_price: e.target.value,
                })
              }
            />

            {/* Quantity */}
            <Input
              type="number"
              placeholder="Quantity"
              value={editingProduct.quantity || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  quantity: e.target.value,
                })
              }
            />
            {/* Commission Margin */}
            <Input
              type="number"
              placeholder="Commission Margin (PV)"
              value={editingProduct.commission_margin || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  commission_margin: e.target.value
                    ? Number(e.target.value)
                    : 0, // ✅ FIXED
                })
              }
            />

            {/* <Input
  placeholder="Barcode"
  value={editingProduct.barcode || ""}
  onChange={(e) =>
    setEditingProduct({ ...editingProduct, barcode: e.target.value })
  }
/> */}
            {/* Weight + Unit */}
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Weight"
                value={editingProduct.weight || ""}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    weight: e.target.value,
                  })
                }
              />

              <select
                className="border p-2 rounded"
                value={editingProduct.weight_unit || "g"}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    weight_unit: e.target.value,
                  })
                }
              >
                <option value="g">Gram</option>
                <option value="kg">KG</option>
                <option value="l">Litre</option>
                <option value="ml">ML</option>
                <option value="packet">Packet</option>
                <option value="piece">Piece</option>
              </select>
            </div>

            {/* Stock */}
            {/* <Input
        type="number"
        placeholder="Stock"
        value={editingProduct.stock || ""}
        onChange={(e) =>
          setEditingProduct({ ...editingProduct, stock: e.target.value })
        }
      /> */}

            {/* Brand */}
            <Input
              placeholder="Brand"
              value={editingProduct.brand || ""}
              onChange={(e) =>
                setEditingProduct({ ...editingProduct, brand: e.target.value })
              }
            />

            {/* 🔥 CATEGORY */}
            <select
              className="w-full border p-2 rounded"
              value={editingProduct.category_id || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  category_id: e.target.value,
                  subcategory_id: "", // reset subcategory
                })
              }
            >
              <option value="">Select Category</option>
              {categories.map((cat: any) => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.category_name}
                </option>
              ))}
            </select>

            {/* 🔥 SUBCATEGORY */}
            {editingProduct.category_id && (
              <select
                className="w-full border p-2 rounded"
                value={editingProduct.subcategory_id || ""}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    subcategory_id: e.target.value,
                  })
                }
              >
                <option value="">Select Subcategory</option>

                {categories
                  .find((c: any) => c.category_id == editingProduct.category_id)
                  ?.children.map((sub: any) => (
                    <option key={sub.subcategory_id} value={sub.subcategory_id}>
                      {sub.subcategory_name}
                    </option>
                  ))}
              </select>
            )}

            {/* 🔥 IMAGE PREVIEW */}
            <div>
              <p className="text-sm mb-1">Current Images</p>
              <div className="flex gap-2 flex-wrap">
                {editingProduct.image_url
                  ?.split(",")
                  .map((img: string, i: number) => (
                    <img
                      key={i}
                      src={`http://localhost:5000/uploads/${img}`}
                      className="w-16 h-16 object-cover rounded"
                    />
                  ))}
              </div>
            </div>

            {/* 🔥 NEW IMAGE UPLOAD */}
            <input
              type="file"
              multiple
              onChange={(e: any) =>
                setEditingProduct({
                  ...editingProduct,
                  newImages: e.target.files,
                })
              }
            />

            <div className="flex gap-2">
              <Button onClick={handleEditSave}>Save & Approve</Button>
              <Button variant="outline" onClick={() => setEditingProduct(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
