import { useState, useEffect, useRef, useCallback } from 'react';

let nextId = 1;

function createCustomer() {
  const type = Math.random() < 0.3 ? 'priority' : 'normal';
  const serviceTime = Math.floor(Math.random() * 96) + 5;
  return { id: nextId++, type, serviceTime };
}

const INITIAL_CASHIERS = [
  { id: 'priority', label: 'Priority Cashier', type: 'priority', currentCustomer: null, timeRemaining: 0, queue: [] },
  { id: 'regular1', label: 'Regular Cashier 1', type: 'regular', currentCustomer: null, timeRemaining: 0, queue: [] },
  { id: 'regular2', label: 'Regular Cashier 2', type: 'regular', currentCustomer: null, timeRemaining: 0, queue: [] },
];

export default function CashierQueue() {
  const [waitingQueue, setWaitingQueue] = useState([]);
  const [cashiers, setCashiers] = useState(INITIAL_CASHIERS);
  const tickRef = useRef(null);

  useEffect(() => {
    tickRef.current = setInterval(() => {
      setCashiers(prev =>
        prev.map(c => {
          if (!c.currentCustomer) return c;
          const newTime = c.timeRemaining - 1;
          if (newTime <= 0) {
            const [next, ...rest] = c.queue;
            return {
              ...c,
              currentCustomer: next || null,
              timeRemaining: next ? next.serviceTime : 0,
              queue: rest,
            };
          }
          return { ...c, timeRemaining: newTime };
        })
      );
    }, 1000);
    return () => clearInterval(tickRef.current);
  }, []);

  const addCustomer = useCallback(() => {
    setWaitingQueue(prev => [...prev, createCustomer()]);
  }, []);

  const assignOne = useCallback(() => {
    setWaitingQueue(prev => {
      if (prev.length === 0) return prev;
      const [customer, ...rest] = prev;

      setCashiers(cashiers => {
        let candidates =
          customer.type === 'priority'
            ? cashiers.filter(c => c.type === 'priority')
            : cashiers.filter(c => c.type === 'regular');

        if (candidates.length === 0) candidates = cashiers;

        const target = candidates.reduce((best, c) =>
          !best || c.queue.length < best.queue.length ? c : best
        );

        return cashiers.map(c =>
          c.id === target.id
            ? {
                ...c,
                currentCustomer: c.currentCustomer || customer,
                timeRemaining: c.currentCustomer ? c.timeRemaining : customer.serviceTime,
                queue: c.currentCustomer ? [...c.queue, customer] : c.queue,
              }
            : c
        );
      });

      return rest;
    });
  }, []);

  return (
    <div className="Title">
      <header className="Cashier-Header">
        <h1>Cashier Queue Simulator</h1>
      </header>
      <main className="workspace">
        <section className="form-panel">
          <div className="form-group">
            <h3>Cashier Queue</h3>
            <button onClick={addCustomer}>Add Customer</button>
            <button onClick={assignOne}>Assign Customer</button>
          </div>

          <div className="cashiers-panel">
            <h3>Cashiers</h3>
            {cashiers.map(c => (
              <div key={c.id}>
                <label>{c.label}</label><br />
                <button>
                  {c.currentCustomer
                    ? `Serving ${c.currentCustomer.type} (time left: ${c.timeRemaining})`
                    : 'Idle Cashier'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="waiting-panel">
          <h3>Waiting Queue</h3>
          {waitingQueue.map(c => (
            <div key={c.id}>
              Customer #{c.id} - {c.type} ({c.serviceTime}s)
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
