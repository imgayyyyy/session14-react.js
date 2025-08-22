import React, { Component } from 'react';

interface State {
  slogan: string;
}

class SloganComponent extends Component<{}, State> {
  state: State = {
    slogan: 'Học code để làm',
  };

  handleChangeState = () => {
    this.setState({ slogan: 'Học code để thành công, Cố lên!!' });
  };

  render() {
    return (
      <div>
        <p>Slogan: {this.state.slogan}</p>
        <button onClick={this.handleChangeState}>Change state</button>
      </div>
    );
  }
}

export default SloganComponent;