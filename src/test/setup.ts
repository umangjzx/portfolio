import '@testing-library/jest-dom'

// jsdom has no canvas; the hero's SignalField already bails out when getContext returns null.
HTMLCanvasElement.prototype.getContext = (() => null) as unknown as HTMLCanvasElement['getContext']
