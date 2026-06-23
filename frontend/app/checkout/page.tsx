"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { useCart } from "@/contexts/cart-context";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  ChevronRight,
  MapPin,
  CreditCard,
  Wallet,
  Building2,
  Truck,
  Package,
  Check,
  ShoppingBag,
  Copy,
  CheckCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Step = "address" | "payment" | "summary";

interface Address {
  name: string;
  phone: string;
  pincode: string;
  address: string;
  city: string;
  state: string;
  landmark: string;
  addressType: "home" | "office";
}
export default function CheckoutPage() {
  const { items, totalItems, totalPrice, totalSavings, clearCart } = useCart();
  const { user } = useAuth() as { user: any };
  const router = useRouter();

  const [walletBalance, setWalletBalance] = useState(0);

  // ✅ FIX: moved inside
  const paymentMethods = [
    {
      id: "wallet",
      name: "Wallet",
      icon: Wallet,
      description: `Available Balance: ₹${walletBalance}`,
    },
    {
      id: "upi",
      name: "UPI",
      icon: Wallet,
      description: "Google Pay, PhonePe, Paytm",
    },
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: CreditCard,
      description: "Visa, Mastercard, RuPay",
      disabled: true,
    },
    {
      id: "netbanking",
      name: "Net Banking",
      icon: Building2,
      description: "All major banks",
      disabled: true,
    },
    {
      id: "cod",
      name: "Cash on Delivery",
      icon: Wallet,
      description: "Pay when you receive",
      disabled: true,
    },
  ];

  const [currentStep, setCurrentStep] = useState<Step>("address");
  const [isLoading, setIsLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [address, setAddress] = useState<Address>({
    name: user?.name || "",
    phone: user?.phone || "",
    pincode: "",
    address: "",
    city: "",
    state: "",
    landmark: "",
    addressType: "home",
  });

  const [selectedPayment, setSelectedPayment] = useState("wallet");
  const [savedAddresses, setSavedAddresses] = useState<any[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [showUpiPopup, setShowUpiPopup] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const [selectedUpiMode, setSelectedUpiMode] = useState("");

  const [upiData, setUpiData] = useState({
    transaction_id: "",
    amount: totalPrice,
    date: "",
    time: "",
  });
  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);

    setTimeout(() => {
      setCopiedField("");
    }, 1500);
  };

  const [adminBank, setAdminBank] = useState<any>(null);

  // ✅ redirect
  useEffect(() => {
    if (!user) router.push("/login");
    if (items.length === 0 && !orderPlaced) router.push("/cart");
  }, [user, items, router, orderPlaced]);

  // ✅ address fetch
  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:5000/api/address/${user.id}`)
      .then((res) => res.json())
      .then(setSavedAddresses)
      .catch(console.error);
  }, [user]);

  // ✅ wallet fetch
  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:5000/api/wallet/balance/${user.id}`)
      .then((res) => res.json())
      .then((data) => setWalletBalance(data.purchase_wallet || 0))
      .catch(console.error);
  }, [user]);
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/bank")
      .then((res) => res.json())
      .then(setAdminBank)
      .catch(console.error);
  }, []);

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const validateAddress = () => {
    if (
      !address.name ||
      !address.phone ||
      !address.pincode ||
      !address.address ||
      !address.city ||
      !address.state
    ) {
      toast.error("Please fill all required fields");
      return false;
    }
    if (address.phone.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number");
      return false;
    }
    if (address.pincode.length !== 6) {
      toast.error("Please enter a valid 6-digit pincode");
      return false;
    }
    return true;
  };

  const handleContinue = async () => {
    if (currentStep === "address") {
      if (!validateAddress()) return;

      console.log("👉 Sending address...");

      try {
        const res = await fetch("http://localhost:5000/api/address/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user?.id,
            name: address.name,
            phone: address.phone,
            pincode: address.pincode,
            address: address.address,
            city: address.city,
            state: address.state,
            landmark: address.landmark,
            addressType: address.addressType,
          }),
        });

        console.log("STATUS:", res.status);

        if (!res.ok) {
          throw new Error("Server error");
        }

        const data = await res.json();

        console.log("API:", data);

        setSelectedAddressId(data.address_id);
        setCurrentStep("payment");
        // ✅ only if success

        toast.success("Continue to payment");
      } catch (err) {
        console.error("❌ Fetch error:", err);

        // ✅ EVEN IF ERROR → MOVE NEXT
        setCurrentStep("payment");

        toast.error("Server issue but continuing...");
      }
    } else if (currentStep === "payment") {
      setCurrentStep("summary");
    }
  };
  const handlePlaceOrder = async () => {
    console.log("🟡 Place Order clicked");

    if (!selectedAddressId) {
      console.log("❌ No address selected");
      toast.error("Select address");
      return;
    }

    setIsLoading(true);

    try {
      console.log("📡 Sending order API...");

      const res = await fetch("http://localhost:5000/api/orders/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user?.id,
          address_id: selectedAddressId,
          payment_method: selectedPayment.toUpperCase(),
          total_amount: totalPrice,
          items: items.map((i) => ({
            product_id: i.id,
            quantity: i.quantity,
            price: i.price,
          })),
        }),
      });

      console.log("📥 Response received:", res);

      const data = await res.json();
      console.log("✅ Order response:", data);

      if (!res.ok) {
        throw new Error(data.error || "Order failed");
      }

      setOrderId(data.orderId);

      if (selectedPayment === "upi") {
        setShowUpiPopup(true); // 🔥 இங்க தான் popup open ஆகணும்
      } else {
        setOrderPlaced(true);
        clearCart();
      }

      toast.success("Order placed ✅");
    } catch (err) {
      console.error("❌ ORDER ERROR:", err);
      toast.error("Order failed ❌");
    }

    setIsLoading(false);
  };
  const submitUpiPayment = async () => {
    if (!upiData.transaction_id) {
      toast.error("Enter transaction id");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/orders/upi-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          order_id: orderId,
          transaction_id: upiData.transaction_id,
          upi_mode: selectedUpiMode, // ✅ THIS MUST BE THERE
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      toast.success("Payment submitted ✅");
      console.log("UPI MODE:", selectedUpiMode);

      setShowUpiPopup(false);
      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      console.error(err);
      toast.error("Payment submit failed ❌");
    }
  };

  // Order Success Screen
  if (orderPlaced) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 bg-muted/30 flex items-center justify-center py-12">
          <div className="text-center px-4 max-w-md">
            <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Order Placed Successfully!
            </h1>
            <p className="text-muted-foreground mb-4">
              Thank you for your order. Your order ID is:
            </p>
            <p className="text-xl font-bold text-[#9f2089] mb-6">{orderId}</p>
            <p className="text-sm text-muted-foreground mb-8">
              You will receive an email confirmation shortly with order details.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/orders">
                <Button variant="outline" className="w-full sm:w-auto">
                  View Orders
                </Button>
              </Link>
              <Link href="/products">
                <Button className="w-full sm:w-auto bg-[#9f2089] hover:bg-[#7a1968] text-white">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-muted/30">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-[#9f2089]">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/cart" className="hover:text-[#9f2089]">
              Cart
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">Checkout</span>
          </nav>
        </div>

        <div className="container mx-auto px-4 pb-8">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium",
                  currentStep === "address"
                    ? "bg-[#9f2089] text-white"
                    : "bg-white text-foreground",
                )}
              >
                <MapPin className="h-4 w-4" />
                Address
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              <div
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium",
                  currentStep === "payment"
                    ? "bg-[#9f2089] text-white"
                    : "bg-white text-foreground",
                )}
              >
                <CreditCard className="h-4 w-4" />
                Payment
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              <div
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium",
                  currentStep === "summary"
                    ? "bg-[#9f2089] text-white"
                    : "bg-white text-foreground",
                )}
              >
                <Package className="h-4 w-4" />
                Summary
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Address Step */}
              {currentStep === "address" && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-[#9f2089]" />
                    Delivery Address
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Full Name *
                      </label>
                      <Input
                        name="name"
                        placeholder="Enter your full name"
                        value={address.name}
                        onChange={handleAddressChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Phone Number *
                      </label>
                      <Input
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={address.phone}
                        onChange={(e) =>
                          setAddress((prev) => ({
                            ...prev,
                            phone: e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10),
                          }))
                        }
                        maxLength={10}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Pincode *
                      </label>
                      <Input
                        name="pincode"
                        placeholder="6-digit pincode"
                        value={address.pincode}
                        onChange={(e) =>
                          setAddress((prev) => ({
                            ...prev,
                            pincode: e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 6),
                          }))
                        }
                        maxLength={6}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        City *
                      </label>
                      <Input
                        name="city"
                        placeholder="City"
                        value={address.city}
                        onChange={handleAddressChange}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Address (House No, Building, Street) *
                      </label>
                      <Input
                        name="address"
                        placeholder="Enter your full address"
                        value={address.address}
                        onChange={handleAddressChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        State *
                      </label>
                      <Input
                        name="state"
                        placeholder="State"
                        value={address.state}
                        onChange={handleAddressChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Landmark (Optional)
                      </label>
                      <Input
                        name="landmark"
                        placeholder="Nearby landmark"
                        value={address.landmark}
                        onChange={handleAddressChange}
                      />
                    </div>
                  </div>

                  {/* Address Type */}
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-foreground mb-3">
                      Address Type
                    </label>
                    <div className="flex gap-4">
                      {["home", "office"].map((type) => (
                        <button
                          key={type}
                          onClick={() =>
                            setAddress((prev) => ({
                              ...prev,
                              addressType: type as "home" | "office",
                            }))
                          }
                          className={cn(
                            "px-4 py-2 rounded-lg border text-sm font-medium capitalize",
                            address.addressType === type
                              ? "border-[#9f2089] bg-[#9f2089]/10 text-[#9f2089]"
                              : "border-border text-muted-foreground",
                          )}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleContinue}
                    className="w-full mt-6 h-12 bg-[#9f2089] hover:bg-[#7a1968] text-white"
                  >
                    Continue to Payment
                  </Button>
                </div>
              )}

              {/* Payment Step */}
              {currentStep === "payment" && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-[#9f2089]" />
                    Payment Method
                  </h2>

                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        disabled={method.disabled}
                        onClick={() => {
                          if (
                            method.id === "wallet" &&
                            walletBalance < totalPrice
                          ) {
                            toast.error("Insufficient wallet balance ❌");
                            return;
                          }

                          if (method.id === "upi") {
                            setSelectedPayment("upi");
                            return;
                          }

                          if (
                            method.id === "wallet" &&
                            walletBalance < totalPrice
                          ) {
                            toast.error("Insufficient wallet balance ❌");
                            return;
                          }

                          if (!method.disabled) {
                            setSelectedPayment(method.id);
                          }
                        }}
                        className={cn(
                          "w-full flex items-center gap-4 p-4 rounded-lg border transition-colors text-left",

                          method.disabled
                            ? "opacity-50 cursor-not-allowed bg-gray-100"
                            : selectedPayment === method.id
                              ? "border-[#9f2089] bg-[#9f2089]/5"
                              : "border-border hover:border-[#9f2089]/50",
                        )}
                      >
                        {/* {method.disabled && (
  <p className="text-xs text-red-500">Currently unavailable</p>
)} */}
                        <div
                          className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center",
                            selectedPayment === method.id
                              ? "bg-[#9f2089]/10"
                              : "bg-muted",
                          )}
                        >
                          <method.icon
                            className={cn(
                              "h-5 w-5",
                              selectedPayment === method.id
                                ? "text-[#9f2089]"
                                : "text-muted-foreground",
                            )}
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">
                            {method.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {method.description}
                          </p>
                        </div>
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                            selectedPayment === method.id
                              ? "border-[#9f2089]"
                              : "border-border",
                          )}
                        >
                          {selectedPayment === method.id && (
                            <div className="w-2.5 h-2.5 rounded-full bg-[#9f2089]" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-4 mt-6">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep("address")}
                      className="flex-1 h-12"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleContinue}
                      className="flex-1 h-12 bg-[#9f2089] hover:bg-[#7a1968] text-white"
                    >
                      Review Order
                    </Button>
                  </div>
                </div>
              )}

              {/* Summary Step */}
              {currentStep === "summary" && (
                <div className="space-y-6">
                  {/* Delivery Address */}
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-[#9f2089]" />
                        Delivery Address
                      </h2>
                      <button
                        onClick={() => setCurrentStep("address")}
                        className="text-sm text-[#9f2089] hover:underline"
                      >
                        Change
                      </button>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium text-foreground">
                        {address.name}
                      </p>
                      <p>{address.address}</p>
                      <p>
                        {address.city}, {address.state} - {address.pincode}
                      </p>
                      {address.landmark && <p>Landmark: {address.landmark}</p>}
                      <p>Phone: {address.phone}</p>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-[#9f2089]" />
                        Payment Method
                      </h2>
                      <button
                        onClick={() => setCurrentStep("payment")}
                        className="text-sm text-[#9f2089] hover:underline"
                      >
                        Change
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {
                        paymentMethods.find((m) => m.id === selectedPayment)
                          ?.name
                      }
                    </p>
                  </div>

                  {/* Order Items */}
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5 text-[#9f2089]" />
                      Order Items ({totalItems})
                    </h2>
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div
                          key={`${item.id}-${item.size}-${item.color}`}
                          className="flex gap-4"
                        >
                          <div className="w-16 h-16 flex-shrink-0 bg-muted rounded-lg flex items-center justify-center">
                            <span className="text-xl font-bold text-gray-300">
                              {item.name.charAt(0)}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground line-clamp-1">
                              {item.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Qty: {item.quantity}{" "}
                              {item.size && `| Size: ${item.size}`}{" "}
                              {item.color && `| Color: ${item.color}`}
                            </p>
                            <p className="text-sm font-semibold text-foreground mt-1">
                              ₹{item.price * item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep("payment")}
                      className="flex-1 h-12"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handlePlaceOrder}
                      disabled={isLoading}
                      className="flex-1 h-12 bg-[#9f2089] hover:bg-[#7a1968] text-white"
                    >
                      {isLoading
                        ? "Placing Order..."
                        : `Place Order - ₹${totalPrice}`}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Price ({totalItems} items)
                    </span>
                    <span className="text-foreground">
                      ₹{totalSavings}
                    </span>
                  </div>
                  {/* <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-₹{totalSavings}</span>
                  </div> */}
                  {/* <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Delivery Charges
                    </span>
                    <span className="text-green-600">FREE</span>
                  </div> */}
                  <div className="pt-3 border-t border-border flex justify-between font-semibold text-foreground text-base">
                    <span>Total Amount</span>
                    <span>₹{totalPrice}</span>
                  </div>
                </div>

                {totalSavings > 0 && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg text-sm text-green-700">
                    You will save ₹{totalSavings} on this order
                  </div>
                )}

                {/* Delivery Info */}
                <div className="mt-6 pt-6 border-t border-border flex items-center gap-3 text-sm text-muted-foreground">
                  <Truck className="h-5 w-5 text-[#9f2089]" />
                  <span>Estimated delivery in 5-7 business days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {showUpiPopup && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
            {/* CARD */}
            <div
              className="
  bg-white w-full max-w-md
  h-[92vh] sm:h-auto
  overflow-y-auto
  p-5 sm:p-6
  rounded-t-3xl sm:rounded-2xl
  space-y-4 shadow-2xl
  animate-slideUp
"
            >
              <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto sm:hidden mb-2"></div>

              <h2 className="text-xl font-semibold text-center">Pay via UPI</h2>

              {/* STEP 1 : SELECT UPI MODE */}
              {!selectedUpiMode && (
                <div className="space-y-3 pt-2">
                  <p className="text-sm text-center text-gray-500">
                    Choose your payment app
                  </p>

                  <div className="grid grid-cols-1 gap-3">
                    {["paytm", "gpay", "phonepe"].map((mode) => (
                      <Button
                        key={mode}
                        variant="outline"
                        className="w-full h-11 text-base capitalize"
                        onClick={() => setSelectedUpiMode(mode)}
                      >
                        {mode}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2 : SHOW SELECTED MODE DETAILS */}
              {selectedUpiMode && (
                <>
                  <p className="text-center font-semibold text-green-600 capitalize">
                    {selectedUpiMode} Payment
                  </p>

                  {/* QR */}
                  <div className="flex justify-center">
                    <img
                      src={`http://localhost:5000/uploads/${adminBank?.[`${selectedUpiMode}_qr`]}`}
                      className="w-36 h-36 sm:w-44 sm:h-44 mx-auto object-contain"
                    />
                  </div>

                  {/* UPI */}
                  <div className="flex items-center justify-between border rounded-lg p-3 text-sm">
                    <span className="break-all">
                      UPI: <b>{adminBank?.[`${selectedUpiMode}_upi`]}</b>
                    </span>
                    <button
                      onClick={() =>
                        handleCopy(adminBank?.[`${selectedUpiMode}_upi`], "upi")
                      }
                      className="text-xs text-blue-600 ml-2"
                    >
                      Copy
                    </button>
                  </div>

                  {/* MOBILE */}
                  <div className="flex items-center justify-between border rounded-lg p-3 text-sm">
                    <span>
                      Mobile: <b>{adminBank?.[`${selectedUpiMode}_mobile`]}</b>
                    </span>
                    <button
                      onClick={() =>
                        handleCopy(
                          adminBank?.[`${selectedUpiMode}_mobile`],
                          "mobile",
                        )
                      }
                      className="text-xs text-blue-600 ml-2"
                    >
                      Copy
                    </button>
                  </div>

                  {/* INPUTS */}
                  <div className="space-y-3 pt-1">
                    <Input
                      placeholder="Transaction ID"
                      value={upiData.transaction_id}
                      onChange={(e) =>
                        setUpiData({
                          ...upiData,
                          transaction_id: e.target.value,
                        })
                      }
                    />

                    <Input
                      placeholder="Amount"
                      value={upiData.amount}
                      onChange={(e) =>
                        setUpiData({
                          ...upiData,
                          amount: parseFloat(e.target.value) || 0,
                        })
                      }
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        type="date"
                        value={upiData.date}
                        onChange={(e) =>
                          setUpiData({ ...upiData, date: e.target.value })
                        }
                      />

                      <Input
                        type="time"
                        value={upiData.time}
                        onChange={(e) =>
                          setUpiData({ ...upiData, time: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      className="flex-1 h-11"
                      onClick={async () => {
                        await fetch(
                          "http://localhost:5000/api/orders/upi-payment",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              order_id: orderId,
                              transaction_id: upiData.transaction_id,
                              upi_mode: selectedUpiMode,
                            }),
                          },
                        );

                        toast.success("Payment submitted ✅");
                        setShowUpiPopup(false);
                        setSelectedUpiMode("");
                        setOrderPlaced(true);
                        clearCart();
                      }}
                    >
                      Submit Payment
                    </Button>

                    <Button
                      variant="outline"
                      className="flex-1 h-11"
                      onClick={() => {
                        setSelectedUpiMode("");
                        setShowUpiPopup(false);
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
