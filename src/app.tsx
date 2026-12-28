import './app.css';

import { configure } from 'mobx';
import { PropsWithChildren, PureComponent } from 'react';

configure({ useProxies: 'never', enforceActions: 'never' });

export default class App extends PureComponent<PropsWithChildren> {
  componentDidShow() {}

  componentDidHide() {}

  componentDidCatchError() {}

  // this.props.children 是将要会渲染的页面
  render() {
    return <>{this.props.children}</>;
  }
}

import Transaction from './pages/transaction';

const App = () => {
  return (
    <View>
      <Text>Welcome to LinJuLi MiniApp</Text>
      <Transaction />
    </View>
  );
};

export default App;
