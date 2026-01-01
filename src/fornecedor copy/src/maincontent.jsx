import Dashboard from "./scenes/dashboard";
import Team from "./scenes/team";
import Invoices from "./scenes/invoices";
import Contacts from "./scenes/contacts";
import Bar from "./scenes/bar";
import Form from "./scenes/form";
import Line from "./scenes/line";
import Pie from "./scenes/pie";
import FAQ from "./scenes/faq";
import Geography from "./scenes/geography";
import Calendar from "./scenes/calendar/calendar";

function MainContent({ currentComponent }) {
    // Render different components based on the currentComponent state
    switch (currentComponent) {
      case 'Manage Team':
        return <Team />;
      case 'Contacts Information':
        return <Contacts />;
      case 'Invoices Balances':
        return <Invoices />;
      case 'Profile Form':
        return <Form />;
      case 'Bar Chart':
        return <Bar />;
      case 'Pie Chart':
        return <Pie />;
      case 'Line Chart':
        return <Line />;
      case 'FAQ Page':
        return <FAQ />;
      case 'Calendar':
        return <Calendar />;
      case 'Geography Chart':
        return <Geography />;
      default:
        return <Dashboard />;
    }
  }

  export default MainContent;