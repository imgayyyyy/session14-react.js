import React, { Component } from 'react';

class Notification extends Component {
  componentDidMount() {
    console.log('Component đã được mount!');
  }

  render() {
    return (
      <div>
        <p>Notification Component</p>
      </div>
    );
  }
}

export default Notification;