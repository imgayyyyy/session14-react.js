import React, { Component } from 'react';

interface State {
  company: string;
}

class CompanyComponent extends Component<{}, State> {
  state: State = {
    company: 'Rikkei Academy',
  };

  handleChangeState = () => {
    this.setState({ company: 'RikkeiSoft' });
  };

  render() {
    return (
      <div>
        <p>Company: {this.state.company}</p>
        <button onClick={this.handleChangeState}>Change state</button>
      </div>
    );
  }
}

export default CompanyComponent;