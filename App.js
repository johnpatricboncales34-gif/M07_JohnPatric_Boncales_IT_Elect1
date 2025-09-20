import {SafeAreaView} from 'react-native';
import ColorChangerApp from './ColorChangerApp'
import CounterApp from './CounterApp'

 function App() {
  return (
    <SafeAreaView style={{flex: 1}}>
    <ColorChangerApp/>
    <CounterApp/>
    </SafeAreaView>
  );
}
export default App;
