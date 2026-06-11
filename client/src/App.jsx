import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import InvestorDashboard from "./pages/InvestorDashboard";
import BusinessDashboard from "./pages/BusinessDashboard";
import BankerDashboard from "./pages/BankerDashboard";
import AdvisorDashboard from "./pages/AdvisorDashboard";

import CreateBusinessProposal from "./pages/CreateBusinessProposal";
import ViewBusinessProposals from "./pages/ViewBusinessProposals";
import CreateInvestorProposal from "./pages/CreateInvestorProposal";
import CreateLoan from "./pages/CreateLoan";
import ViewQueries from "./pages/ViewQueries";
import AddSolution from "./pages/AddSolution";
import CreateQuery from "./pages/CreateQuery";
import ViewLoans from "./pages/ViewLoans";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/investor" element={<InvestorDashboard />} />
        <Route path="/business" element={<BusinessDashboard />} />
        <Route path="/banker" element={<BankerDashboard />} />
        <Route path="/advisor" element={<AdvisorDashboard />} />
        <Route path="/create-query" element={<CreateQuery />} />
        <Route path="/view-loans" element={<ViewLoans />} />

        <Route
          path="/create-business-proposal"
          element={<CreateBusinessProposal />}
        />

        <Route
          path="/view-business-proposals"
          element={<ViewBusinessProposals />}
        />

        <Route
          path="/create-investor-proposal"
          element={<CreateInvestorProposal />}
        />

        <Route
          path="/create-loan"
          element={<CreateLoan />}
        />

        <Route
          path="/view-queries"
          element={<ViewQueries />}
        />

        <Route
          path="/add-solution"
          element={<AddSolution />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;