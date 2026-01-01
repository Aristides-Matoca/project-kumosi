import Dashboard from "./scenes/dashboard";
import Invoices from "./scenes/invoices";
import Form from "./scenes/form";
import FAQ from "./scenes/faq";
import Calendar from "./scenes/calendar/calendar";
import FullFeaturedCrudGrid from "./scenes/espacos";

function MainContent({ currentComponent }) {
    // Render different components based on the currentComponent state
    switch (currentComponent) { 
      case 'Reservas':
        return <Invoices />;
        case 'Gestão de Espaços':
        return <FullFeaturedCrudGrid />;
      case 'Perfil':
        return <Form />;
      case 'FAQ Page':
        return <FAQ />;
      case 'Agenda':
        return <Calendar />;
      default:
        return <Dashboard />;
    }
  }

  export default MainContent;