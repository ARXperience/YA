import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
from joblib import dump

df = pd.read_csv('data/synthetic_eta_dataset.csv')

target = 'total_eta_min'
features = ['hour_of_day','day_of_week','distance_km','temp_c','rain_mm','traffic_index',
            'restaurant_prep_minutes','courier_to_restaurant_min','travel_time_min']

X = df[features]
y = df[target]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestRegressor(n_estimators=200, random_state=42, n_jobs=-1)
model.fit(X_train, y_train)

preds = model.predict(X_test)
mae = mean_absolute_error(y_test, preds)
print(f"MAE: {mae:.2f} min")

dump(model, 'ml/eta_rf_baseline.joblib')
print("Modelo guardado en ml/eta_rf_baseline.joblib")
