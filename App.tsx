import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from "./src/navigation/RootNavigation";

export const App = () => {
  return (
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
  )
}

export default App;