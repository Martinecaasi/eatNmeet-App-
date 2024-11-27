import React, { useCallback, useContext, useEffect, useState } from 'react';
import {
  TextInput,
  StyleSheet,
  Text,
  View,
  FlatList,
  Dimensions,
  ImageBackground,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { MainContext } from '../Context/MainContext';

const { width, height } = Dimensions.get('window');

export default function Events() {
  const { fetchEvents } = useContext<any>(MainContext);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [nextWeekEvents, setNextWeekEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showLocationOptions, setShowLocationOptions] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [kosherFilter, setKosherFilter] = useState<string | null>(null); // Kosher filter
  const [cities, setCities] = useState<string[]>([]); // Cities list

  const image = require('../Images/background.jpg');

  // Fetch cities from API
  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await fetch(
          'https://data.gov.il/api/3/action/datastore_search?resource_id=e9701dcb-9f1c-43bb-bd44-eb380ade542f&limit=100000'
        );
        const data = await response.json();
        const cityNames = Array.from(
          new Set(data.result.records.map((record: any) => record.name_in_english))
        );
        setCities(cityNames);
      } catch (error) {
        console.error('Error fetching cities:', error);
      }
    };
    fetchCities();
  }, []);

  const handleSearch = (query: string) => {
    const filtered = nextWeekEvents.filter((event: any) => {
      let eventCity = '';
      if (typeof event.event_location === 'string') {
        eventCity = event.event_location.toLowerCase();
      } else if (event.event_location?.city) {
        eventCity = event.event_location.city.toLowerCase();
      }

      const eventDate = new Date(event.event_date).toLocaleDateString('en-GB');

      return (
        (eventCity.includes(query.toLowerCase()) || eventDate.includes(query)) &&
        (selectedDate
          ? new Date(event.event_date).toDateString() === selectedDate.toDateString()
          : true) &&
        (selectedLocation ? eventCity.includes(selectedLocation.toLowerCase()) : true) &&
        (kosherFilter === null || event.event_kosher === kosherFilter)
      );
    });
    setFilteredEvents(filtered);
  };

  const handleKosherFilter = (value: string | null) => {
    setKosherFilter(value);
    handleSearch(searchQuery); // Update search results
  };

  const handleSelectLocation = (location: string) => {
    setSelectedLocation(location);
    setShowLocationOptions(false);
    handleSearch(searchQuery); // Update search results
  };

  async function loadEvents() {
    const fetchedEvents = await fetchEvents();
    setNextWeekEvents(fetchedEvents);
    setFilteredEvents(fetchedEvents);
  }

  useFocusEffect(
    useCallback(() => {
      loadEvents();
      setSearchQuery('');
      setSelectedDate(null);
      setSelectedLocation('');
      setKosherFilter(null);
      setShowLocationOptions(false);
    }, [])
  );

  const navigation = useNavigation();

  function EventItem({ item }: any) {
    return (
      <TouchableOpacity onPress={() => navigation.navigate('Event', { event: item })}>
        <View style={styles.mainview}>
          <Text style={styles.titleEvent}>{item.event_hostFName} {item.event_hostLName}</Text>
          <Text style={styles.infoText}>
            <Ionicons name="calendar" size={16} color="black" /> Date - {new Date(item.event_date).toLocaleDateString()}
          </Text>
          <Text style={styles.infoText}>
            <Ionicons name="location" size={16} color="black" /> Location - {typeof item.event_location === 'string' ? item.event_location : item.event_location?.city}
          </Text>
          <Text style={styles.infoText}>
            <Ionicons name="checkmark-circle" size={16} color={item.event_kosher === 'true' ? 'green' : 'grey'} /> Kosher - {item.event_kosher === 'true' ? 'Yes' : 'No'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <ImageBackground source={image} style={styles.image}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.title}>
          <Text style={styles.titleText}>Where To</Text>
          <Text style={styles.titleText}>EatnMeet Next?</Text>
        </View>
        <TextInput
          style={styles.searchBar}
          placeholder="Search by city or date..."
          onChangeText={(query) => {
            setSearchQuery(query);
            handleSearch(query);
          }}
          value={searchQuery}
        />
        <View style={styles.filtersContainer}>
          <TouchableOpacity style={styles.filterButtondate} onPress={() => setShowDatePicker(true)}>
            <Text style={styles.filterButtonText}>
              {selectedDate ? selectedDate.toLocaleDateString('en-GB') : 'Date'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButtonlocation} onPress={() => setShowLocationOptions(!showLocationOptions)}>
            <Text style={styles.filterButtonText}>{selectedLocation || 'Location'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButtonkosher} onPress={() => handleKosherFilter(kosherFilter === 'true' ? null : 'true')}>
            <Text style={styles.filterButtonText}>{kosherFilter === 'true' ? 'Show All' : 'Kosher'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => handleSearch(searchQuery)}
        >
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>


        {showDatePicker && (
          <DateTimePicker
            value={selectedDate || new Date()}
            mode="date"
            display="default"
            onChange={(event, date) => {
              setShowDatePicker(false);
              if (date) {
                setSelectedDate(date);
                handleSearch(searchQuery);
              }
            }}
          />
        )}

        {showLocationOptions && (
          <View style={styles.locationOptionsContainer}>
            <FlatList
              data={cities}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => handleSelectLocation(item)}>
                  <Text style={styles.locationOptionText}>{item}</Text>
                </TouchableOpacity>
              )}
              style={styles.locationOptionsList}
              contentContainerStyle={styles.locationOptionsContent}
            />
          </View>
        )}


        <FlatList
          data={filteredEvents}
          renderItem={({ item }): any => <EventItem item={item} />}
          keyExtractor={(item: any) => item._id.toString()}
          ListEmptyComponent={
            <View style={styles.noEventsView}>
              <Text style={styles.noEventsText}>No events match your search .</Text>
            </View>
          }
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  mainview: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 30,
    justifyContent: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  searchButton: {
    backgroundColor: '#F7ECD1',
    marginHorizontal: 100,
    padding: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 3,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: 'black',
  },
  searchButtonText: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
  },
  
  locationOptionsContainer: {
    marginHorizontal: 20,
    padding: 10,
    backgroundColor: '#FFF',
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    marginTop: 5,
    maxHeight: 200, // הגבלת הגובה
  },
  locationOptionsList: {
    width: '100%',
  },
  locationOptionsContent: {
    paddingBottom: 10,
  },
  // orange: #F9C194 LightPink: #EFD1DF Torquise: #8EDAD9 yellow: #F7ECD1 DarkPink: #F598B6
  locationOptionText: {
    paddingVertical: 10,
    fontSize: 16,
    color: 'black',
    borderBottomWidth: 1,
    borderBottomColor: '#F598B6',
  },
  titleEvent: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  safeArea: {
    flex: 1,
    marginTop: 20,
    marginBottom: 0,
  },
  titleText: {
    fontSize: 37,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'left',
    paddingLeft: 32,
    shadowColor: 'black',
    shadowOpacity: 0.3,
  },
  searchBar: {
    marginHorizontal: 20,
    height: 40,
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 20,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    marginTop: 20,
  },
  filtersContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
  },
  filterButton: {
    backgroundColor: '#8EDAD9',
    marginHorizontal: 10,
    padding: 10,
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 20,
  },
  filterButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  locationOptions: {
    marginHorizontal: 20,
    padding: 10,
    backgroundColor: '#FFF',
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 3,
    marginTop: 5,
  },
  image: {
    flex: 1,
    width: width,
    height: height,
  },
  noEventsView: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  noEventsText: {
    marginTop: 100,
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  filterButtonlocation: {
    backgroundColor: '#F598B6',
    marginHorizontal: 10,
    padding: 10,
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 20,
  },
  // orange: #F9C194 LightPink: #EFD1DF Torquise: #8EDAD9 yellow: #F7ECD1 DarkPink: #F598B6
  filterButtondate: {
    backgroundColor: '#F9C194',
    marginHorizontal: 10,
    padding: 10,
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 20,
  },
  filterButtonkosher: {
    backgroundColor: '#8EDAD9',
    marginHorizontal: 10,
    padding: 10,
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 20,
  },
}); 