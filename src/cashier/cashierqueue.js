import { useState, useEffect, useRef, useCallback } from 'react';

let nextId = 1;

function createCustomer() {
  const type = Math.random() < 0.3 ? 'priority' : 'normal';
  const serviceTime = Math.floor(Math.random() * 96) + 5;
  return { id: nextId++, type, serviceTime };
}

const INITIAL_CASHIERS = [
  { id: 'priority', label: 'Priority Cashier', type: 'priority', currentCustomer: null, timeRemaining: 0, queue: [] },
  { id: 'regular1', label: 'Regular Cashier', type: 'regular', currentCustomer: null, timeRemaining: 0, queue: [] },
  { id: 'regular2', label: 'Regular Cashier', type: 'regular', currentCustomer: null, timeRemaining: 0, queue: [] },
];

export default function CashierQueue() {
  const [waitingQueue, setWaitingQueue] = useState([]);
  const [cashiers, setCashiers] = useState(INITIAL_CASHIERS);
  const tickRef = useRef(null);

  useEffect(() => {
    tickRef.current = setInterval(() => {
      setCashiers((prev) =>
        prev.map((c) => {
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
    setWaitingQueue((prev) => [...prev, createCustomer()]);
  }, []);

  const assignOne = useCallback(() => {
    setWaitingQueue((prev) => {
      if (prev.length === 0) return prev;
      const customer = prev[0];
      const rest = prev.slice(1);
      setCashiers((cashiers) => {
        let candidates;
        if (customer.type === 'priority') {
          candidates = cashiers.filter((c) => c.type === 'priority');
        } else {
          const regularCandidates = cashiers.filter((c) => c.type === 'regular');
          candidates = regularCandidates.length > 0 ? regularCandidates : cashiers;
        }

        if (candidates.length === 0) candidates = cashiers;

        const target = candidates.reduce((best, c) => {
          const bLen = best.currentCustomer ? best.queue.length + 1 : 0;
          const cLen = c.currentCustomer ? c.queue.length + 1 : 0;
          return cLen < bLen ? c : best;
        });

        return cashiers.map((c) => {
          if (c.id !== target.id) return c;
          if (!c.currentCustomer) {
            return { ...c, currentCustomer: customer, timeRemaining: customer.serviceTime };
          }
          return { ...c, queue: [...c.queue, customer] };
        });
      });
      return rest;
    });
  }, []);

  const assignAll = useCallback(() => {
    setWaitingQueue((prev) => {
      prev.forEach((customer) => {
        setCashiers((cashiers) => {
          let candidates;
          if (customer.type === 'priority') {
            candidates = cashiers.filter((c) => c.type === 'priority');
          } else {
            const regularCandidates = cashiers.filter((c) => c.type === 'regular');
            candidates = regularCandidates.length > 0 ? regularCandidates : cashiers;
          }

          if (candidates.length === 0) candidates = cashiers;

          const target = candidates.reduce((best, c) => {
            const bLen = best.currentCustomer ? best.queue.length + 1 : 0;
            const cLen = c.currentCustomer ? c.queue.length + 1 : 0;
            return cLen < bLen ? c : best;
          });

          return cashiers.map((c) => {
            if (c.id !== target.id) return c;
            if (!c.currentCustomer) {
              return { ...c, currentCustomer: customer, timeRemaining: customer.serviceTime };
            }
            return { ...c, queue: [...c.queue, customer] };
          });
        });
      });
      return [];
    });
  }, []);

  return (
    <div className="Title">
      <header className="app-header">
        <h2>Cashier Queue Simulator</h2>
      </header>
      <main className="workspace">
        <section className="form-panel">
          <div className="form-grid">
            <div className="form-group">
              <div>
                <label htmlFor="fullName">Cashier Queue</label>
                <br />
                <button className="btn-customer" onClick={addCustomer}>Add Customer</button>
                <br />
                <button className="btn-customer" onClick={assignOne}>Assign Customer</button>
                <br />
                <button className="btn-customer" onClick={assignAll}>Assign All Customer</button>
                <br />
              </div>
            </div>
            <div className="form-group">
              <strong>Waiting Queue</strong>
              {waitingQueue.length === 0 ? (
                <p>No customers waiting.</p>
              ) : (
                <ul>
                  {waitingQueue.map((c) => (
                    <li key={c.id} style={{ color: c.type === 'priority' ? 'red' : 'blue' }}>
                      ID: {c.id} | {c.serviceTime}s
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
        <section className="preview-panel">
          <div className="preview-container">
            {cashiers.map((cashier) => (
              <div key={cashier.id} style={{ textAlign: 'center', minWidth: '150px' }}>
                <label><strong>{cashier.label}</strong></label>
                {cashier.currentCustomer ? (
                  <div>
                    <button className="btn-cashier">
                      Now serving: Customer {cashier.currentCustomer.id}
                      <br />
                      ({cashier.timeRemaining}secs remaining)
                    </button>
                    {cashier.queue.length > 0 && (
                      <div>
                        <small>Queue</small>
                        <ul style={{ listStyle: 'disc', textAlign: 'left', paddingLeft: '20px' }}>
                          {cashier.queue.map((c) => (
                            <li key={c.id} style={{ color: c.type === 'priority' ? 'red' : 'blue', fontSize: '12px' }}>
                              Customer #{c.id} ({c.serviceTime} secs)
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <button className="btn-cashier">Idle Cashier</button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}