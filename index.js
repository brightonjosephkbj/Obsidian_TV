import { registerRootComponent } from 'expo';
import { withErrorReporting } from './services/errorReporter';
import App from './app/Root';

registerRootComponent(withErrorReporting(App));
