import React, { Component } from 'react';

class Exercise01 extends Component {
  state = {
    userName: 'YourName',
  };

  render() {
    return (
      <div>
        <p>User Name: {this.state.userName}</p>
      </div>
    );
  }
}

export default Exercise01;