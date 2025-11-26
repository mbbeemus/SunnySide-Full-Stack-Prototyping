import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Iphone } from "@/pages/Iphone";
import { AtlasCedarCarousel } from "@/pages/AtlasCedarCarousel";
import { AtlasCedarDetail } from "@/pages/AtlasCedarDetail";
import { PlantDetail } from "@/pages/PlantDetail";
import { PlantDetailInfo } from "@/pages/PlantDetailInfo";
import { ScanQRCode } from "@/pages/ScanQRCode";
import { LogPlants } from "@/pages/LogPlants";
import { LogDetail } from "@/pages/LogDetail";

function Router() {
  return (
    <Switch>
      {/* Add pages below */}
      <Route path="/" component={Iphone} />
      <Route path="/carousel" component={AtlasCedarCarousel} />
      <Route path="/atlas-cedar" component={AtlasCedarDetail} />
      <Route path="/plant/:slug" component={PlantDetail} />
      <Route path="/plant/:slug/details" component={PlantDetailInfo} />
      <Route path="/scan" component={ScanQRCode} />
      <Route path="/log" component={LogPlants} />
      <Route path="/log/:id" component={LogDetail} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
