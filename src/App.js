import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();

    // ✅ State initialization
    this.state = {
      Person: {
        fullName: "Nelson Ngumo",
        bio: "DevOps Engineer and ICT Strategist passionate about automation and cloud computing.",
        imgSrc: "https://via.placeholder.com/200",
        profession: "DevOps Engineer"
      },
      shows: false,
      timeInterval: 0
    };
  }

  // ✅ Lifecycle method (component mounted)
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState(prevState => ({
        timeInterval: prevState.timeInterval + 1
      }));
    }, 1000);
  }

  // ✅ Cleanup timer
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // ✅ Toggle function
  toggleShow = () => {
    this.setState({
      shows: !this.state.shows
    });
  };

  render() {
    const { Person, shows, timeInterval } = this.state;

    return (
      <div style={styles.container}>
        <h1>Class-Based Profile</h1>

        <button onClick={this.toggleShow} style={styles.button}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        <p>⏱ Time since component mounted: {timeInterval} seconds</p>

        {shows && (
          <div style={styles.card}>
            <img src={Person.imgSrc} alt="Profile" style={styles.image} />
            <h2>{Person.fullName}</h2>
            <p><strong>Profession:</strong> {Person.profession}</p>
            <p>{Person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

// ✅ Inline Styling
const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial"
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  card: {
    marginTop: "20px",
    display: "inline-block",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    width: "300px",
    background: "#f9f9f9"
  },
  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%"
  }
};

export default App;
