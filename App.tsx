import { NavigationContainer } from '@react-navigation/native';
import {AppStackNavigation} from "./src/navigation/RootNavigation";

export const App = () => {
  return (
      <NavigationContainer>
          <AppStackNavigation />
      </NavigationContainer>
  )
}

export default App;