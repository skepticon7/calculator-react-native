import {TouchableOpacity, View, StyleSheet, Text, TextInput} from "react-native";
import {useState} from "react";


const Cell = ({value , onFocus ,editable = false}) => {
    return (
        <View style={styles.cell}>
            <TextInput
                style={styles.cellText}
                editable={editable}
                value={value}
                keyboardType="numeric"
                onFocus={onFocus}
                onChangeText={() => {}}
            />
        </View>
    )
};

export default function CalculatorUI() {

    const [operand1 , setOperand1] = useState("");
    const [operand2 , setOperand2] = useState("");
    const [operator , setOperator] = useState("");
    const [activeOperand, setActiveOperand] = useState("operand1");
    const [result , setResult] = useState("");

    const number = [
        [7 , 8 , 9],
        [4 , 5 , 6],
        [1 , 2 , 3],
        [0]
    ]

    const operators = ["*" , "+" , "-" , "/"];

    const handleResult = () => {

        const num1 = parseFloat(operand1);
        const num2 = parseFloat(operand2);

        if(isNaN(num1) || isNaN(num2) || !operator) {
            setResult("Invalid inputs");
            return;
        }

        let calculatedResult;
        switch (operator) {
            case "+" :
                calculatedResult = num1 + num2;
                break;
            case "-":
                calculatedResult = num1 - num2;
                break;
            case "*":
                calculatedResult = num1 * num2;
                break;
            case "/":
                if(num2 === 0) {
                    setResult("Cannot divide by 0");
                    return;
                }
                calculatedResult = num1 / num2;
                break;
            default:
                setResult("Invalid operator");
                break;
        }

        setResult(calculatedResult.toString());

    }


    const handleNumber = (num) => {
        if(activeOperand === "operand1") {
            setOperand1(prev => prev + num.toString());
        }else if(activeOperand === "operand2") {
            setOperand2(prev => prev + num.toString());
        }
    }


    const handleOperator = (op) => {
        if (!operand1) return;
        setOperator(op);
        setActiveOperand("operand2")
    }

    const handleClear = () => {
        setOperator("");
        setActiveOperand("operand1")
        setOperand1("")
        setOperator("")
        setOperand2("")
        setResult("")
    }

    return (
      <View style={styles.container}>

          <View style={styles.cellContainer}>
              <Cell onFocus={() => setActiveOperand("operand1")} value={operand1} editable={true}/>
              <Cell  value={operator} editable={true}/>
              <Cell onFocus={() => setActiveOperand("operand2")} value={operand2} editable={true}/>
          </View>

          <View style={styles.resultContainer}>
              <Text style={styles.resultText}>Result : {result}</Text>
          </View>


          <View style={styles.main}>
              <View style={styles.numbers}>
                  {number.map((row , index) => (
                      <View style={styles.row} key={index}>
                          {row.map((num ) => (
                              <TouchableOpacity onPress={() => handleNumber(num)} key={num} style={styles.button}>
                                  <Text style={styles.buttonText}>{num}</Text>
                              </TouchableOpacity>
                          ))}
                      </View>
                  ))}
              </View>

              <View style={styles.operators}>
                  {operators.map((op) => (
                      <TouchableOpacity onPress={() => handleOperator(op)} key={op} style={styles.operatorsColor}>
                          <Text style={styles.buttonText}>{op}</Text>
                      </TouchableOpacity>
                  ))}
                  <TouchableOpacity onPress={handleResult} style={styles.equalColor}>
                      <Text style={styles.buttonText}>=</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleClear} style={styles.clearColor}>
                      <Text style={styles.buttonText}>C</Text>
                  </TouchableOpacity>
              </View>

          </View>

      </View>
    );
}


const styles = StyleSheet.create({
    container : {
        flex : 1,
        justifyContent : "center",
        padding:20
    },
    cellContainer : {
        flexDirection : "row",
        justifyContent : "center",
        alignItems : "center",
        marginBottom : 10,
        gap : 10
    },
    main : {
        flexDirection : "row",
        gap : 6
    },
    numbers : {
      flexDirection : "column",
      gap : 5
    },
    operators : {
        flexDirection : "column",
        gap : 5,
    },
    row : {
        flexDirection : "row",
        gap : 5,
        justifyContent : "space-around",
    },
    button : {
        backgroundColor : "#000",
        padding : 20,
        borderRadius : 10,
        minWidth : 60,
        alignItems : "center"
    },
    buttonText: {
        color : "#FFF",
        fontSize: 24,
        fontWeight: "bold",
    },
    operatorsColor : {
        backgroundColor : "#D69F27",
        padding : 20,
        borderRadius : 10,
        minWidth : 60,
        alignItems : "center"
    },
    equalColor : {
        backgroundColor : "#00FF2F",
        padding : 20,
        borderRadius : 10,
        minWidth : 60,
        alignItems : "center"
    },
    clearColor:{
        backgroundColor : "#FF2E00",
        padding : 20,
        borderRadius : 10,
        minWidth : 60,
        alignItems : "center"
    },
    resultContainer : {
        flex : 'row',
        alignItems : "start",
        justifyContent : "center",
        padding : 10,
        backgroundColor : "#0C0A09",
        marginBottom : 10,
        borderRadius : 5,
    },
    resultText : {
        color : "#FFF",
        fontSize : "1rem",
        fontWeight : "bold"
    },
    cell: {
        width: 80,
        height: 60,
        borderWidth: 2,
        borderColor: "#000",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
    cellText: {
        borderWidth : 0,
        outlineStyle : 'none',
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        width: "100%",
        color: "#333",
    },
});