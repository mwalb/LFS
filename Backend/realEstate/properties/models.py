from django.db import models
from django.contrib.auth.models import User


class Property(models.Model):

    # PROPERTY CATEGORY
    CATEGORY_CHOICES = [
        ("house", "House"),
        ("plot", "Plot"),
        ("farm", "Farm"),
    ]

    # PROPERTY STATUS
    STATUS_CHOICES = [
        ("available", "Available"),
        ("sold", "Sold"),
        ("pending", "Pending"),
    ]

    # OWNER / AGENT
    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="properties"
    )

    # BASIC INFORMATION
    title = models.CharField(max_length=200)
    description = models.TextField()

    # PROPERTY CATEGORY
    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES,
        default="plot"
    )

    # PROPERTY STATUS
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="available"
    )

    # PRICE
    price = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    # LOCATION DETAILS
    location = models.CharField(max_length=255)
    city = models.CharField(max_length=100, blank=True)
    region = models.CharField(max_length=100, blank=True)

    # PROPERTY SIZE
    size = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True,
        help_text="Size in square meters"
    )

    # HOUSE DETAILS
    bedrooms = models.IntegerField(null=True, blank=True)
    bathrooms = models.IntegerField(null=True, blank=True)

    # FEATURED PROPERTY
    is_featured = models.BooleanField(default=False)

    # AVAILABILITY CONTROL
    is_active = models.BooleanField(default=True)

    # MAIN IMAGE
    image = models.ImageField(
        upload_to="properties/",
        null=True,
        blank=True
    )

    # TIMESTAMP TRACKING
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title


# MULTIPLE PROPERTY IMAGES
class PropertyImage(models.Model):

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="images"
    )

    image = models.ImageField(upload_to="properties/gallery/")

    def __str__(self):
        return f"Image for {self.property.title}"