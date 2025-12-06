import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Button } from "../components/ui/button";
import { CheckCircle, Package, Clock, MapPin } from "lucide-react";

const PaymentSuccess = () => {
  const orderNumber = `FD${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const estimatedTime = "30-45 minutes";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            {/* Success Icon */}
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-success/10 flex items-center justify-center animate-bounce-gentle">
              <CheckCircle className="w-14 h-14 text-success" />
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4 text-success">
              Payment Successful!
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Thank you for your order. We're preparing your delicious food right now!
            </p>

            {/* Order Info Card */}
            <div className="bg-card rounded-2xl p-8 shadow-card mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">Order Number</p>
                  <p className="font-display font-bold text-lg">{orderNumber}</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                  <p className="font-display font-bold text-lg">{estimatedTime}</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="font-display font-bold text-lg text-secondary">Preparing</p>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="relative">
                <div className="flex justify-between items-center">
                  <div className="flex flex-col items-center z-10">
                    <div className="w-10 h-10 rounded-full bg-success flex items-center justify-center mb-2">
                      <CheckCircle className="w-5 h-5 text-success-foreground" />
                    </div>
                    <span className="text-xs font-medium">Confirmed</span>
                  </div>

                  <div className="flex flex-col items-center z-10">
                    <div className="w-10 h-10 rounded-full bg-secondary animate-pulse flex items-center justify-center mb-2">
                      <span className="text-secondary-foreground font-bold">2</span>
                    </div>
                    <span className="text-xs font-medium">Preparing</span>
                  </div>

                  <div className="flex flex-col items-center z-10">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-2">
                      <span className="text-muted-foreground font-bold">3</span>
                    </div>
                    <span className="text-xs text-muted-foreground">On the way</span>
                  </div>

                  <div className="flex flex-col items-center z-10">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-2">
                      <span className="text-muted-foreground font-bold">4</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Delivered</span>
                  </div>
                </div>

                <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted -z-0">
                  <div className="h-full w-1/4 bg-success" />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button variant="hero" size="lg">
                  Order More Food
                </Button>
              </Link>

              <Link to="/">
                <Button variant="outline" size="lg">
                  Back to Home
                </Button>
              </Link>
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              A confirmation email has been sent to your email address.
              <br />
              Need help? Contact us at{" "}
              <a href="mailto:support@foodie.com" className="text-primary hover:underline">
                support@foodie.com
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PaymentSuccess;
