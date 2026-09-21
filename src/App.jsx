import { MotionConfig } from 'framer-motion'
import { RouterProvider } from 'react-router-dom'
import { appRouter } from './routes'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={appRouter} />
    </MotionConfig>
  )
}

export default App
