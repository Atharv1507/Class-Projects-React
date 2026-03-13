import { useState, useEffect } from 'react'
import DonorCard from './components/DonorCard'
import FilterBar from './components/FilterBar'
import LoadingSpinner from './components/LoadingSpinner'
import './App.css'

// Blood group options
const BLOOD_GROUPS = ['All', 'O+', 'O−', 'A+', 'A−', 'B+', 'B−', 'AB+', 'AB−']

// Generate random blood groups
const getRandomBloodGroup = () => {
  const groups = ['O+', 'O−', 'A+', 'A−', 'B+', 'B−', 'AB+', 'AB−']
  return groups[Math.floor(Math.random() * groups.length)]
}

// Generate random cities
const getCities = () => {
  const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose']
  return cities
}

const getRandomCity = () => {
  const cities = getCities()
  return cities[Math.floor(Math.random() * cities.length)]
}

function App() {
  const [donors, setDonors] = useState([])
  const [filteredDonors, setFilteredDonors] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All')
  const [searchCity, setSearchCity] = useState('')
  const [sortBy, setSortBy] = useState('none')
  const [requestStatus, setRequestStatus] = useState({})

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        
        const donorsData = data.map(user => ({
          id: user.id,
          name: user.name,
          bloodGroup: getRandomBloodGroup(),
          city: getRandomCity(),
          availability: Math.random() > 0.3, 
          phone: user.phone,
          email: user.email
        }))
        
        setDonors(donorsData)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching donors:', error)
        setLoading(false)
      }
    }

    fetchDonors()
  }, [])

  // Filter and sort donors
  useEffect(() => {

  let result = [...donors]; 

  if (selectedBloodGroup !== 'All') {
    result = result.filter(donor => donor.bloodGroup === selectedBloodGroup);
  }
  if (searchCity) {
    result = result.filter(donor => 
      donor.city.toLowerCase().includes(searchCity.toLowerCase())
    );
  }


  if (sortBy === 'availability') {
    result.sort((a, b) => {
      if (a.availability === b.availability) return 0;
      return a.availability ? -1 : 1; 
    });
  } else if (sortBy === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  setFilteredDonors(result);
}, [donors, selectedBloodGroup, searchCity, sortBy]);


  const handleRequest = (donorId) => {
    setRequestStatus(prev => ({
      ...prev,
      [donorId]: true
    }))
  }


  const availableDonorsCount = filteredDonors.filter(d => d.availability).length

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">

      <header className="bg-red-600 text-white py-4 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🩸</span>
            <div>
              <h1 className="text-3xl font-bold">Blood Donor Finder</h1>
              <p className="text-red-100">Find and request blood donors instantly</p>
            </div>
          </div>
        </div>
      </header>


      <main className="max-w-7xl mx-auto px-4 py-8">

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Total Donors</p>
            <p className="text-3xl font-bold text-red-600">{donors.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Available</p>
            <p className="text-3xl font-bold text-green-600">{availableDonorsCount}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Requests Sent</p>
            <p className="text-3xl font-bold text-blue-600">{Object.keys(requestStatus).length}</p>
          </div>
        </div>


        <FilterBar
          bloodGroups={BLOOD_GROUPS}
          selectedBloodGroup={selectedBloodGroup}
          onBloodGroupChange={setSelectedBloodGroup}
          searchCity={searchCity}
          onSearchCityChange={setSearchCity}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />


        {filteredDonors.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 mb-2">❌ No donors found</p>
            <p className="text-gray-500">Try adjusting your filters or search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map(donor => (
              <DonorCard
                key={donor.id}
                donor={donor}
                requested={requestStatus[donor.id] || false}
                onRequest={() => handleRequest(donor.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
