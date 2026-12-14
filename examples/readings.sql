-- Daily average of verified readings by station.
SELECT station_id, ROUND(AVG(height), 2) AS mean_height
FROM tide_readings
WHERE verified = TRUE AND height BETWEEN 0.25 AND 3.5
GROUP BY station_id
ORDER BY mean_height DESC;
