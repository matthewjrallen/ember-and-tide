from dataclasses import dataclass
from decimal import Decimal


@dataclass(frozen=True)
class Reading:
    """A verified reading from a coastal station."""

    station: str
    height: Decimal

    def label(self) -> str:
        return f"{self.station}: {self.height:.2f} m"


print(Reading("Lido East", Decimal("1.82")).label())
