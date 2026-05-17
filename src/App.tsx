import { useState } from 'react'
import { Card, Text, Button } from '@gravity-ui/uikit'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px', backgroundColor: 'var(--g-color-base-background)' }}>
      <Card style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <Text variant="display-2">Botnitsa</Text>
        <Text variant="body-2">Welcome to the new design using Gravity UI</Text>
        <Button view="action" size="xl" onClick={() => setCount(c => c + 1)}>
          Clicked {count} times
        </Button>
      </Card>
    </div>
  )
}

export default App
