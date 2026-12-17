// Componente principal: define la navegación por pestañas (tabs).
// Cada pestaña es una vista: Historial, Rutinas y Progreso.
// La vista de "Nuevo entreno" va fuera de las pestañas porque es
// un formulario al que se llega con el botón + o desde una rutina.

import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { barbellOutline, calendarOutline, statsChartOutline } from 'ionicons/icons';
import { Redirect, Route } from 'react-router-dom';
import Entrenos from './pages/Entrenos';
import NuevoEntreno from './pages/NuevoEntreno';
import Progreso from './pages/Progreso';
import Rutinas from './pages/Rutinas';

/* CSS básico de Ionic: sin estos imports los componentes se ven sin estilo. */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';

/* Tema personalizado (colores de la app). */
import './theme/variables.css';

setupIonicReact();

const App = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
            <IonRouterOutlet>
              <Route exact path="/nuevo">
                <NuevoEntreno />
              </Route>
              <Route exact path="/entrenos">
                <Entrenos />
              </Route>
              <Route exact path="/rutinas">
                <Rutinas />
              </Route>
              <Route exact path="/progreso">
                <Progreso />
              </Route>
              <Route exact path="/">
                <Redirect to="/entrenos" />
              </Route>
            </IonRouterOutlet>
            <IonTabBar slot="bottom">
              <IonTabButton tab="entrenos" href="/entrenos">
                <IonIcon icon={barbellOutline} />
                <IonLabel>Historial</IonLabel>
              </IonTabButton>
              <IonTabButton tab="rutinas" href="/rutinas">
                <IonIcon icon={calendarOutline} />
                <IonLabel>Rutinas</IonLabel>
              </IonTabButton>
              <IonTabButton tab="progreso" href="/progreso">
                <IonIcon icon={statsChartOutline} />
                <IonLabel>Progreso</IonLabel>
              </IonTabButton>
            </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
