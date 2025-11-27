/* eslint-disable no-debugger */
import React from "react";
class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: "",
    };
  }
  async componentDidMount() {
    const Data = await fetch("https://api.github.com/users/AkshayMarch7");
    const response = await Data.json();
    console.log(response);
    
    this.setState({
      data: response,
    });
  }
  render() {
    const { name } = this.state.data;
    return (
      <div>
        <h2>Name :{name}</h2>
        <h2>Contact : manivassv@gmail.com</h2>
      </div>
    );
  }
}
export default UserClass;
