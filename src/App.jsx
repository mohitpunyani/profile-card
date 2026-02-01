import ProfileCard from "./components/ProfileCard";
import "./App.css";
export default function App() {
  return (
    
    
    <div className="min-h-screen bg-gray-100 flex items-center justify-center gap-8">
      <ProfileCard
        name="Mohit Punyani"
        role="Frontend Developer"
        image="https://i.pravatar.cc/150?img=3"
      />

      <ProfileCard
        name="Aman Verma"
        role="Backend Developer"
        image="https://i.pravatar.cc/150?img=5"
      />
    </div>
  );
}
