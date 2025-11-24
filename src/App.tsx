import EffectSidebar from './components/EffectSidebar';
import EffectPreview from './components/EffectPreview';
import EffectControls from './components/EffectControls';

function App() {
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Left Sidebar - Effect Browser */}
      <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
        <EffectSidebar />
      </div>

      {/* Center - Live Preview */}
      <div className="flex-1 overflow-y-auto">
        <EffectPreview />
      </div>

      {/* Right Sidebar - Parameters */}
      <div className="w-96 bg-white border-l border-gray-200 overflow-y-auto">
        <EffectControls />
      </div>
    </div>
  );
}

export default App;
