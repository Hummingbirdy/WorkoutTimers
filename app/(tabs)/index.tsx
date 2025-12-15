import { StyleSheet, Pressable, TextInput } from 'react-native';
import { View, Text } from '@/components/Themed';
import React, { useState } from 'react';
import WeightTimer from '@/components/WeightTimer/timer';
import * as Speech from 'expo-speech';
import DropDownPicker from 'react-native-dropdown-picker';

const UpDown = 1;
const DownUp = 2;
const InOut = 3;
const OutIn = 4;

var callback: NodeJS.Timer;
export default function TabOneScreen() {
  const [showTimer, setTimer] = useState(false);
  const [isPaused, setPause] = useState(false);
  const [timerRef, setTimerRef] = useState(callback);
  const [timerArrayRef, setArrayTimerRef] = useState<NodeJS.Timer[]>([]);
  const [setNumber, setSetNumber] = useState(1);
  const [repNumber, setRepNumber] = useState(1);
  const [maxSet, setMaxSet] = useState('4');
  const [maxRep, setMaxRep] = useState('12');
  const [maxSecondsWait, setMaxSecondsWait] = useState('60');
  const [maxCountIn, setMaxCountIn] = useState('10');
  const [numberOfCountdownSeconds, setNumberOfCountdownSeconds] = useState(10);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownValue, setDropdownValue] = useState(UpDown);
  const [dropdownItems, setDropdownItems] = useState([
    {
      label: 'Up -> Down', value: UpDown,
      containerStyle: {
        backgroundColor: "#720079"
      },
      labelStyle: {
        color: "#fff"
      }
    },
    {
      label: 'Down -> Up', value: DownUp,
      containerStyle: {
        backgroundColor: "#720079"
      },
      labelStyle: {
        color: "#fff"
      }
    },
    {
      label: 'In -> Out', value: InOut,
      containerStyle: {
        backgroundColor: "#720079"
      },
      labelStyle: {
        color: "#fff"
      }
    },
    {
      label: 'Out -> In', value: OutIn,
      containerStyle: {
        backgroundColor: "#720079"
      },
      labelStyle: {
        color: "#fff"
      }
    }
  ]);

  function clearAllTimers() {
    clearTimeout(timerRef);
    timerArrayRef.map(id => {
      clearTimeout(id);
    });
  }

  function onPause() {
    setPause(true);
    clearAllTimers();
  };

  function onRestart() {
    setPause(false);
    setTimer(true);
    countdown(numberOfCountdownSeconds, setNumber, repNumber);
  }

  function onStop() {
    setTimer(false);
    clearAllTimers();
    setSetNumber(1);
    setRepNumber(1);
    setNumberOfCountdownSeconds(parseInt(maxCountIn));
  }
  function onStart() {
    setPause(false);
    setTimer(true);
    setNumberOfCountdownSeconds(parseInt(maxCountIn));
    countdown(parseInt(maxCountIn), setNumber, repNumber);
  }

  return (
    <View style={styles.container}>
      {showTimer ? (
        <View style={styles.buttonRow}>
          <View style={styles.nine}>
            <WeightTimer
              setNumber={setNumber} repNumber={repNumber}
              numberOfCountdownSeconds={numberOfCountdownSeconds} />
          </View>
          <View style={styles.buttonRow}>
            <View style={styles.actionRow}>
              <Pressable style={styles.button} onPress={() => onStop()}>
                <Text style={styles.buttonText}>Reset</Text>
              </Pressable>
              {
                isPaused ?
                  (
                    <Pressable style={styles.button} onPress={() => onRestart()}>
                      <Text style={styles.buttonText}>Start</Text>
                    </Pressable>
                  )
                  :
                  (
                    <Pressable style={styles.button} onPress={() => onPause()}>
                      <Text style={styles.buttonText}>Pause</Text>
                    </Pressable>
                  )
              }

            </View>
          </View>
        </View>
      ) :
        (
          <View style={styles.container}>
            <View style={styles.two}>
              <View style={styles.settingsColumns}>
                <View style={styles.settingsColumns}>
                  <Text style={styles.tinyText}>Number of Sets</Text>
                  <TextInput
                    value={maxSet}
                    onChangeText={(num) => setMaxSet(num)}
                    style={styles.input}
                  />
                </View>
                <View style={styles.settingsColumns}>
                  <Text style={styles.tinyText}>Count In to Start</Text>
                  <TextInput
                    value={maxCountIn}
                    onChangeText={(num) => setMaxCountIn(num)}
                    style={styles.input}
                  />
                </View>
              </View>
              <View style={styles.settingsColumns}>
                <View style={styles.settingsColumns}>
                  <Text style={styles.tinyText}>Number of Reps</Text>
                  <TextInput
                    value={maxRep}
                    onChangeText={(num) => { setMaxRep(num); console.log(`max reps: ${num}`) }}
                    style={styles.input}
                  />
                </View>
                <View style={styles.settingsColumns}>
                  <Text style={styles.tinyText}>Seconds Between Reps</Text>
                  <TextInput
                    value={maxSecondsWait}
                    onChangeText={(num) => setMaxSecondsWait(num)}
                    style={styles.input}
                  />
                </View>
              </View>
            </View>
            <View style={styles.dropdownSpace}>
              <View>
                <DropDownPicker
                  open={dropdownOpen}
                  value={dropdownValue}
                  items={dropdownItems}
                  setOpen={setDropdownOpen}
                  setValue={setDropdownValue}
                  setItems={setDropdownItems}
                  style={{
                    backgroundColor: '#720079'
                  }}
                  textStyle={{
                    color: '#fff'
                  }}
                />
              </View>
            </View>
            <View style={styles.one}>
              <Pressable style={styles.button} onPress={() => onStart()}>
                <Text style={styles.buttonText}>START</Text>
              </Pressable>
            </View>
          </View>
        )
      }
    </View>
  );

  function countdown(number: number, set: number, rep: number) {
    console.log(`Countdown with ${number} ${set} ${rep}`);
    var id = setTimeout(() => {
      console.log(`check coundown num: ${number}`);
      if (number > 1) {
        var newNum = number - 1;
        if (newNum < 6) {
          Speech.speak((newNum).toString());
        }
        setNumberOfCountdownSeconds(newNum);
        countdown(newNum, set, rep);
      } else {
        Speech.speak("Start");
        workout(rep, set);
      }

    }, 1000);
    setTimerRef(id);
  }


  function workout(rep: number, set: number) {
    console.log(`Starting workout on ${rep}, ${set}`);
    console.log(`${maxRep} - ${maxSet}`)
    console.log(`${numberOfCountdownSeconds} - ${setNumber} - ${repNumber}`)
    var id = setTimeout(() => {
      if (rep <= parseInt(maxRep)) {
        var firstCue = checkFirstCue();
        Speech.speak(firstCue);
        var nestedTimerId: NodeJS.Timer;

        nestedTimerId = setTimeout(() => {
          Speech.speak("2")
        }, 1000);
        setArrayTimerRef(prev => [...prev, nestedTimerId]);

        nestedTimerId = setTimeout(() => {
          Speech.speak("3")
        }, 2000);
        setArrayTimerRef(prev => [...prev, nestedTimerId]);

        nestedTimerId = setTimeout(() => {
          var secondCue = checkSecondCue();
          Speech.speak(secondCue);
        }, 3000);
        setArrayTimerRef(prev => [...prev, nestedTimerId]);

        nestedTimerId = setTimeout(() => {
          Speech.speak("2")
        }, 4000);
        setArrayTimerRef(prev => [...prev, nestedTimerId]);

        nestedTimerId = setTimeout(() => {
          Speech.speak("3")
        }, 5000);
        setArrayTimerRef(prev => [...prev, nestedTimerId]);

        nestedTimerId = setTimeout(() => {
          Speech.speak(rep.toString())
        }, 6000);
        setArrayTimerRef(prev => [...prev, nestedTimerId]);

        nestedTimerId = setTimeout(() => {
          var newNum = rep + 1;
          setRepNumber(newNum);
          workout(newNum, set);
        }, 6000);
        setArrayTimerRef(prev => [...prev, nestedTimerId]);
      }
      else if (set < parseInt(maxSet)) {
        Speech.speak("Stop");
        var newSet = set + 1;
        setSetNumber(newSet);
        setRepNumber(1);
        setNumberOfCountdownSeconds(5);
        countdown(parseInt(maxSecondsWait), newSet, 1);
      }
      else {
        Speech.speak("Done");
        setSetNumber(1);
        setRepNumber(1);
        setNumberOfCountdownSeconds(parseInt(maxCountIn));
        setTimer(false);
      }
    }, 1000);
    setTimerRef(id);
  }

  function checkFirstCue() {
    switch (dropdownValue) {
      case UpDown:
        return "up";
      case DownUp:
        return "down";
      case InOut:
        return "in";
      case OutIn:
        return "out";
      default:
        return "error";
    }
  }

  function checkSecondCue() {
    switch (dropdownValue) {
      case UpDown:
        return "down";
      case DownUp:
        return "up";
      case InOut:
        return "out";
      case OutIn:
        return "in";
      default:
        return "error";
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  },
  buttonRow: {
    flex: 1
  },
  one: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  dropdownSpace: {
    flex: 2,
    flexDirection: 'column',
    alignItems: 'center'
  },
  two: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  settingsColumns: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tinyText: {
    fontSize: 15
  },
  nine: {
    flex: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  actionRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 4,
    elevation: 3,
    backgroundColor: '#e86d05'
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  input: {
    width: 44,
    height: 44,
    padding: 10,
    marginTop: 20,
    marginBottom: 10,
    backgroundColor: '#720079',
    color: '#fff'
  },
});