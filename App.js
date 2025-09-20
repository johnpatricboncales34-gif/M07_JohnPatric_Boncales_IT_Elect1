import {SafeAreaView} from 'react-native';
import MessengerApp from './MessengerApp'
import CommentApp from './CommentApp'

 function App() {
  return (
    <SafeAreaView style={{flex: 1}}>
      <CommentApp/>
    <MessengerApp/>
    </SafeAreaView>
  );
}
export default App;
