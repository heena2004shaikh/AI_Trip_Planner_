import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { MapPin, CalendarDays, Wallet } from 'lucide-react';
import { SelectBudgetOptions, SelectTravelList } from '@/constants/Options';
import Button from '@/components/ui/Button1';
import { toast } from 'sonner';

const FreePlaceSearch = () => {
  const [query, setQuery] = useState('');
  const [places, setPlaces] = useState([]);
  const [tripDays, setTripDays] = useState('');
  const [selectedBudget, setSelectedBudget] = useState<number | null>(null);
  const [selectedTravelType, setSelectedTravelType] = useState<number | null>(null);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length < 3) {
      setPlaces([]);
      return;
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${value}&format=json&limit=5`
    );
    const data = await res.json();
    setPlaces(data);
  };

  
  
  

  return (
    <div className="sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-10">
      <h2 className="font-bold text-4xl text-blue-700 flex items-center gap-2">
        <MapPin className="w-8 h-8" />
        Tell us your travel preference
      </h2>
      <p className="mt-3 text-gray-600 text-lg">
        Provide some basic info and get a custom itinerary tailored to your style.
      </p>

      {/* Destination */}
      <div className="mt-10">
        <label className="text-xl font-semibold flex items-center gap-2">
          <MapPin className="w-5 h-5 text-blue-600" />
          Destination
        </label>
        <Input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="Search for a place..."
          className="mt-3"
        />

        {places.length > 0 && (
          <ul className="mt-3 bg-white shadow-lg rounded-md max-h-60 overflow-y-auto border">
            {places.map((place: any, index) => (
              <li
                key={index}
                className="p-3 hover:bg-gray-100 cursor-pointer border-b"
                onClick={() => {
                  setQuery(place.display_name);
                  setPlaces([]);
                }}
              >
                {place.display_name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Trip Duration */}
      <div className="mt-8">
        <label className="text-xl font-semibold flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-green-600" />
          Trip Duration (in days)
        </label>
        <Input
          placeholder="e.g. 3"
          type="number"
          className="mt-3"
          value={tripDays}
          onChange={(e) => setTripDays(e.target.value)}
        />
      </div>

      {/* Budget Options */}
      <div className="mt-8">
        <label className="text-xl font-semibold flex items-center gap-2">
          <Wallet className="w-5 h-5 text-yellow-600" />
          Your Budget
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-5">
          {SelectBudgetOptions.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedBudget(index)}
              className={`p-5 border rounded-xl shadow-sm hover:shadow-xl transition duration-300 cursor-pointer bg-white ${
                selectedBudget === index ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className="text-3xl mb-3 text-blue-500">{item.icon}</div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Travel Preferences */}
      <div className="mt-8">
        <label className="text-xl font-semibold flex items-center gap-2">
          <Wallet className="w-5 h-5 text-yellow-600" />
          Travel Type
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-5">
          {SelectTravelList.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedTravelType(index)}
              className={`p-5 border rounded-xl shadow-sm hover:shadow-xl transition duration-300 cursor-pointer bg-white ${
                selectedTravelType === index ? 'ring-2 ring-green-500' : ''
              }`}
            >
              <div className="text-3xl mb-3 text-blue-500">{item.icon}</div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Button */}
      <div className="my-10 flex justify-end">
        <Button text="Generate a Trip" onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default FreePlaceSearch;
