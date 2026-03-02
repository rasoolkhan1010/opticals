import { useState, useEffect } from "react";
import { useAdminCheck, useAdminLogout } from "@/hooks/use-admin";
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from "@/hooks/use-products";
import { useOrders } from "@/hooks/use-orders";
import { useMessages } from "@/hooks/use-messages";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Glasses, LogOut, Plus, Pencil, Trash2, Box, ShoppingBag, MessageSquare, Settings } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  price: z.coerce.number().min(0),
  cost: z.coerce.number().min(0),
  stock: z.coerce.number().min(0),
  category: z.string().min(2),
  image: z.string().url(),
});

type ProductForm = z.infer<typeof productSchema>;

export default function AdminDashboard() {
  const { data: auth, isLoading: authLoading } = useAdminCheck();
  const [, setLocation] = useLocation();
  const { mutateAsync: logout } = useAdminLogout();

  const { data: products = [] } = useProducts();
  const { data: orders = [] } = useOrders();
  const { data: messages = [] } = useMessages();

  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<ProductForm>({
    resolver: zodResolver(productSchema)
  });

  useEffect(() => {
    if (!authLoading && !auth?.authenticated) {
      setLocation("/admin/login");
    }
  }, [authLoading, auth, setLocation]);

  if (authLoading || !auth?.authenticated) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  const handleLogout = async () => {
    await logout();
    setLocation("/admin/login");
  };

  const openAddModal = () => {
    setEditingId(null);
    reset({
      name: "", description: "", price: 0, cost: 0, stock: 10, category: "", image: ""
    });
    setIsProductModalOpen(true);
  };

  const openEditModal = (product: any) => {
    setEditingId(product.id);
    reset({
      name: product.name,
      description: product.description,
      price: product.price,
      cost: product.cost,
      stock: product.stock,
      category: product.category,
      image: product.image,
    });
    setIsProductModalOpen(true);
  };

  const onProductSubmit = async (data: ProductForm) => {
    try {
      if (editingId) {
        await updateProduct.mutateAsync({ id: editingId, ...data });
      } else {
        await createProduct.mutateAsync(data);
      }
      setIsProductModalOpen(false);
    } catch (error) {
      console.error("Product submission failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Topbar */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Glasses className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-lg">Admin Dashboard</span>
          </div>
          <Button variant="ghost" className="text-muted-foreground hover:text-destructive" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
        <Tabs defaultValue="products" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="products" className="flex items-center gap-2"><Box className="w-4 h-4"/> Products</TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2"><ShoppingBag className="w-4 h-4"/> Orders</TabsTrigger>
            <TabsTrigger value="messages" className="flex items-center gap-2"><MessageSquare className="w-4 h-4"/> Messages</TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2" onClick={() => setLocation("/custom")}><Settings className="w-4 h-4"/> White Label</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center bg-card p-6 rounded-2xl border border-border">
              <div>
                <h2 className="text-2xl font-bold font-display">Products Inventory</h2>
                <p className="text-muted-foreground text-sm">Manage your optical store items</p>
              </div>
              <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
                <DialogTrigger asChild>
                  <Button onClick={openAddModal}><Plus className="w-4 h-4 mr-2" /> Add Product</Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{editingId ? "Edit Product" : "Add New Product"}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit(onProductSubmit)} className="space-y-4 pt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Name</Label>
                        <Input {...register("name")} />
                        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Input {...register("category")} placeholder="e.g. Sunglasses" />
                        {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label>Price (₹)</Label>
                        <Input type="number" {...register("price")} />
                      </div>
                      <div className="space-y-2">
                        <Label>Cost (₹)</Label>
                        <Input type="number" {...register("cost")} />
                      </div>
                      <div className="space-y-2">
                        <Label>Stock</Label>
                        <Input type="number" {...register("stock")} />
                      </div>
                      <div className="space-y-2">
                        <Label>Image URL</Label>
                        <Input {...register("image")} placeholder="https://..." />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Input {...register("description")} />
                    </div>
                    <Button type="submit" className="w-full mt-4" disabled={createProduct.isPending || updateProduct.isPending}>
                      {editingId ? "Update Product" : "Create Product"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>
                        <img src={p.image} alt={p.name} className="w-12 h-12 object-contain bg-white rounded-md border" />
                      </TableCell>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell className="uppercase text-xs font-bold">{p.category}</TableCell>
                      <TableCell>₹{p.price}</TableCell>
                      <TableCell>{p.stock}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => openEditModal(p)} className="text-blue-500 hover:text-blue-700 hover:bg-blue-50">
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => deleteProduct.mutate(p.id)} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {products.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No products found</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell>#{o.id}</TableCell>
                      <TableCell>
                        <div className="font-medium">{o.customerDetails.name}</div>
                        <div className="text-xs text-muted-foreground">{o.customerDetails.phone}</div>
                      </TableCell>
                      <TableCell>{(o.items as any[]).length} items</TableCell>
                      <TableCell className="font-bold">₹{o.total}</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800 uppercase tracking-wider">
                          {o.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                  {orders.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No orders yet</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
             <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell className="font-medium">{m.name}</TableCell>
                      <TableCell>
                        <div className="text-sm">{m.email}</div>
                        <div className="text-xs text-muted-foreground">{m.phone}</div>
                      </TableCell>
                      <TableCell className="max-w-md truncate">{m.message}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(m.createdAt!).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                  {messages.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">No messages</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}
