import React from "react";
import ReactDOM from "react-dom/client";


// Components...
/*
Header
    -logo
    -Nav items
Body
    -Search
    -Restaurant container
    -Restaurant card
Footer
    -copyright
    -links
    -address
    -contact
*/


const Header = ()=> {
    return (
        <div className="header">
            <div className="logo">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8OuehiKgX4SAjQeOmZnepWy7EhtuqTcg0YR4JkXIGFg&s=10"/>
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>Contact Us</li>
                    <li>About</li>
                    <li>Help</li>
                    <li>Cart</li>
                    
                </ul>
            </div>

        </div>
    )
};

const RestroCard = (props) =>{
    const {resData} = props;

    const {
        cloudinaryImageId, 
        name, 
        avgRating, 
        cuisines,
        costForTwo
    } = resData?.info;       //this is called as optional chaining....


    return(
        <div className="res-card" style={{backgroundColor:"#b4abab"}}>
            <h3>{name}</h3>
            <img src={
                "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + cloudinaryImageId
            }
            />
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating}</h4>
            <h4>{costForTwo}</h4>
            <h4>{resData.info.sla.deliveryTime} minutes</h4>
        </div>
    )
}

const resList =  [
                  {
                    "info": {
                      "id": "816861",
                      "name": "Bakingo",
                      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/7/17/ef58baf6-1cc3-4578-be24-bc1a09e8a8ca_816861.JPG",
                      "locality": "Juhi Kalan",
                      "areaName": "Kanpur Tehsil",
                      "costForTwo": "₹299 for two",
                      "cuisines": [
                        "Bakery",
                        "Desserts",
                        "Beverages",
                        "Snacks"
                      ],
                      "avgRating": 4.7,
                      "parentId": "3818",
                      "avgRatingString": "4.7",
                      "totalRatingsString": "5.4K+",
                      "sla": {
                        "deliveryTime": 50,
                        "lastMileTravel": 14,
                        "serviceability": "SERVICEABLE",
                        "slaString": "50-60 mins",
                        "lastMileTravelString": "14.0 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-08-01 01:00:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "brand_cards/Badges%202026/43_Best%20in%20Cakes%20&%20Desserts2026.png",
                            "description": "Top-rated for Cakes & Desserts, based on user votes."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Top-rated for Cakes & Desserts, based on user votes.",
                                  "imageId": "brand_cards/Badges%202026/43_Best%20in%20Cakes%20&%20Desserts2026.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "60% OFF",
                        "subHeader": "UPTO ₹120"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "4.6",
                          "ratingCount": "178"
                        },
                        "source": "GOOGLE",
                        "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/bakingo-juhi-kalan-kanpur-tehsil-rest816861",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "316613",
                      "name": "KFC",
                      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/7/1/fdc79bbf-890d-406a-bb69-07de0d21c2a3_316613.JPG",
                      "locality": "H block",
                      "areaName": "Kakadeo",
                      "costForTwo": "₹400 for two",
                      "cuisines": [
                        "Burgers",
                        "Fast Food",
                        "Rolls & Wraps"
                      ],
                      "avgRating": 4.4,
                      "parentId": "547",
                      "avgRatingString": "4.4",
                      "totalRatingsString": "9.7K+",
                      "sla": {
                        "deliveryTime": 47,
                        "lastMileTravel": 12.8,
                        "serviceability": "SERVICEABLE",
                        "slaString": "45-50 mins",
                        "lastMileTravelString": "12.8 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-08-01 05:00:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
                            "description": "Top-rated for Bolt, based on user votes."
                          },
                          {
                            "imageId": "brand_cards/Badges%202026/41_Best%20in%20Burger2026.png",
                            "description": "Top-rated for Burger, based on user votes."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Top-rated for Bolt, based on user votes.",
                                  "imageId": "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
                                  "theme": ""
                                }
                              },
                              {
                                "attributes": {
                                  "description": "Top-rated for Burger, based on user votes.",
                                  "imageId": "brand_cards/Badges%202026/41_Best%20in%20Burger2026.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "50% OFF",
                        "discountTag": "FLAT DEAL"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "--"
                        }
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/kfc-h-block-kakadeo-rest316613",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "262891",
                      "name": "Wow! Momo",
                      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/25/9906ee89-e48e-4117-9d21-ff346ac9cc8c_262891.JPG",
                      "locality": "Govind Nagar",
                      "areaName": "Nandlal Chawraha",
                      "costForTwo": "₹300 for two",
                      "cuisines": [
                        "Momos",
                        "Chinese",
                        "fastfood",
                        "Asian",
                        "Beverages"
                      ],
                      "avgRating": 4.3,
                      "parentId": "1776",
                      "avgRatingString": "4.3",
                      "totalRatingsString": "4.9K+",
                      "sla": {
                        "deliveryTime": 55,
                        "lastMileTravel": 14.6,
                        "serviceability": "SERVICEABLE",
                        "slaString": "50-60 mins",
                        "lastMileTravelString": "14.6 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-08-01 03:00:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "brand_cards/Badges%202026/46_Best%20in%20Chinese2026.png",
                            "description": "Top-rated for Chinese, based on user votes."
                          },
                          {
                            "imageId": "brand_cards/Badges%202026/66_Best%20in%20Momo2026.png",
                            "description": "Top-rated for Momo, based on user votes."
                          },
                          {
                            "imageId": "Rxawards/_CATEGORY-Chinese.png",
                            "description": "Top-rated for Chinese, based on user votes."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Top-rated for Chinese, based on user votes.",
                                  "imageId": "brand_cards/Badges%202026/46_Best%20in%20Chinese2026.png",
                                  "theme": ""
                                }
                              },
                              {
                                "attributes": {
                                  "description": "Top-rated for Momo, based on user votes.",
                                  "imageId": "brand_cards/Badges%202026/66_Best%20in%20Momo2026.png",
                                  "theme": ""
                                }
                              },
                              {
                                "attributes": {
                                  "description": "Top-rated for Chinese, based on user votes.",
                                  "imageId": "Rxawards/_CATEGORY-Chinese.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "ITEMS",
                        "subHeader": "AT ₹69"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "4.6",
                          "ratingCount": "958"
                        },
                        "source": "GOOGLE",
                        "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/wow-momo-govind-nagar-nandlal-chawraha-rest262891",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "435684",
                      "name": "Pizza Hut",
                      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/15/c50c184f-3510-4af7-9566-7efcc05cee65_435684.JPG",
                      "locality": "Saket Nagar",
                      "areaName": "Saket Nagar",
                      "costForTwo": "₹350 for two",
                      "cuisines": [
                        "Pizzas"
                      ],
                      "avgRating": 4.3,
                      "parentId": "721",
                      "avgRatingString": "4.3",
                      "totalRatingsString": "4.5K+",
                      "sla": {
                        "deliveryTime": 54,
                        "lastMileTravel": 13.5,
                        "serviceability": "SERVICEABLE",
                        "slaString": "50-60 mins",
                        "lastMileTravelString": "13.5 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-08-01 05:00:00",
                        "opened": true
                      },
                      "badges": {

                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {

                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "50% OFF",
                        "discountTag": "FLAT DEAL"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "4.5",
                          "ratingCount": "1.4K+"
                        },
                        "source": "GOOGLE",
                        "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/pizza-hut-saket-nagar-rest435684",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "241296",
                      "name": "Biryani By Kilo",
                      "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/7/28/2227c5bc-d7e6-49d2-bd12-cf2d39eb91e4_241296.jpg",
                      "locality": "Swaroop Nagar",
                      "areaName": "Fazalganj",
                      "costForTwo": "₹499 for two",
                      "cuisines": [
                        "Biryani",
                        "Hyderabadi",
                        "Kebabs",
                        "Mughlai",
                        "Desserts"
                      ],
                      "avgRating": 4.3,
                      "parentId": "130",
                      "avgRatingString": "4.3",
                      "totalRatingsString": "9.2K+",
                      "sla": {
                        "deliveryTime": 68,
                        "lastMileTravel": 12.6,
                        "serviceability": "SERVICEABLE",
                        "slaString": "65-75 mins",
                        "lastMileTravelString": "12.6 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-07-31 23:59:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "brand_cards/Badges%202026/39_Best%20in%20Biryani2026.png",
                            "description": "Top-rated for Biryani, based on user votes."
                          },
                          {
                            "imageId": "newg.png",
                            "description": "Premium gourmet restaurant offering an elevated, high-quality food experience."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Top-rated for Biryani, based on user votes.",
                                  "imageId": "brand_cards/Badges%202026/39_Best%20in%20Biryani2026.png",
                                  "theme": ""
                                }
                              },
                              {
                                "attributes": {
                                  "description": "Premium gourmet restaurant offering an elevated, high-quality food experience.",
                                  "imageId": "newg.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "60% OFF",
                        "subHeader": "UPTO ₹120"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "3.9",
                          "ratingCount": "698"
                        },
                        "source": "GOOGLE",
                        "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/biryani-by-kilo-swaroop-nagar-fazalganj-rest241296",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "75142",
                      "name": "Sagar Ratna",
                      "cloudinaryImageId": "skyo2balygiwsdbq789r",
                      "locality": "Lajpat Nagar",
                      "areaName": "Lajpat Nagar",
                      "costForTwo": "₹250 for two",
                      "cuisines": [
                        "South Indian",
                        "Chinese",
                        "Thalis",
                        "Desserts"
                      ],
                      "avgRating": 4.3,
                      "veg": true,
                      "parentId": "793",
                      "avgRatingString": "4.3",
                      "totalRatingsString": "10K+",
                      "sla": {
                        "deliveryTime": 60,
                        "lastMileTravel": 13,
                        "serviceability": "SERVICEABLE",
                        "slaString": "60-70 mins",
                        "lastMileTravelString": "13.0 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-07-31 23:00:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                            "description": "Meals with high protein, low calorie and no added sugar"
                          },
                          {
                            "imageId": "brand_cards/Badges%202026/32_Best%20in%20South%20Indian2026.png",
                            "description": "Top-rated for South Indian, based on user votes."
                          },
                          {
                            "imageId": "v1695133679/badges/Pure_Veg111.png",
                            "description": "Serves only 100% vegetarian food, with no non-veg items."
                          }
                        ]
                      },
                      "isOpen": true,
                      "aggregatedDiscountInfoV2": {

                      },
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Meals with high protein, low calorie and no added sugar",
                                  "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                                  "theme": ""
                                }
                              },
                              {
                                "attributes": {
                                  "description": "Top-rated for South Indian, based on user votes.",
                                  "imageId": "brand_cards/Badges%202026/32_Best%20in%20South%20Indian2026.png",
                                  "theme": ""
                                }
                              },
                              {
                                "attributes": {
                                  "description": "Serves only 100% vegetarian food, with no non-veg items.",
                                  "imageId": "v1695133679/badges/Pure_Veg111.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "4.0",
                          "ratingCount": "4.2K+"
                        },
                        "source": "GOOGLE",
                        "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/sagar-ratna-lajpat-nagar-rest75142",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "144738",
                      "name": "Shukla Bhojnalay",
                      "cloudinaryImageId": "2f8f74df112ef6cd9078dfe40bc1f3e2",
                      "locality": "Bara",
                      "areaName": "Barra",
                      "costForTwo": "₹100 for two",
                      "cuisines": [
                        "Thalis",
                        "South Indian",
                        "Chinese",
                        "Desserts",
                        "Punjabi"
                      ],
                      "avgRating": 4.2,
                      "veg": true,
                      "parentId": "13488",
                      "avgRatingString": "4.2",
                      "totalRatingsString": "50K+",
                      "sla": {
                        "deliveryTime": 58,
                        "lastMileTravel": 12.8,
                        "serviceability": "SERVICEABLE",
                        "slaString": "55-65 mins",
                        "lastMileTravelString": "12.8 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-07-31 23:59:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "v1695133679/badges/Pure_Veg111.png",
                            "description": "Serves only 100% vegetarian food, with no non-veg items."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Serves only 100% vegetarian food, with no non-veg items.",
                                  "imageId": "v1695133679/badges/Pure_Veg111.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "70% OFF",
                        "subHeader": "UPTO ₹140"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "3.8",
                          "ratingCount": "1.9K+"
                        },
                        "source": "GOOGLE",
                        "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/shukla-bhojnalay-bara-barra-rest144738",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "500850",
                      "name": "Vadilal Ice Creams",
                      "cloudinaryImageId": "y7gidhlolat7d3tajnb6",
                      "locality": "Shastri Nagar",
                      "areaName": "Vijay Nagar",
                      "costForTwo": "₹200 for two",
                      "cuisines": [
                        "Ice Cream",
                        "Desserts",
                        "Cakes",
                        "Beverages",
                        "Bakery"
                      ],
                      "avgRating": 4.5,
                      "veg": true,
                      "parentId": "11745",
                      "avgRatingString": "4.5",
                      "totalRatingsString": "1.3K+",
                      "sla": {
                        "deliveryTime": 49,
                        "lastMileTravel": 13.7,
                        "serviceability": "SERVICEABLE",
                        "slaString": "45-50 mins",
                        "lastMileTravelString": "13.7 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-07-31 23:59:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "brand_cards/Badges%202026/56_Best%20in%20Ice%20Cream2026.png",
                            "description": "Top-rated for Ice Cream, based on user votes."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Top-rated for Ice Cream, based on user votes.",
                                  "imageId": "brand_cards/Badges%202026/56_Best%20in%20Ice%20Cream2026.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "ITEMS",
                        "subHeader": "AT ₹24"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "--"
                        }
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/vadilal-ice-creams-shastri-nagar-vijay-nagar-rest500850",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "742658",
                      "name": "Goila Butter Chicken",
                      "cloudinaryImageId": "2acf0681a049dea7dac7271cf7ccc560",
                      "locality": "Fajalganj",
                      "areaName": "RK Nagar",
                      "costForTwo": "₹600 for two",
                      "cuisines": [
                        "North Indian",
                        "Biryani",
                        "Kebabs",
                        "Desserts"
                      ],
                      "avgRating": 3.9,
                      "parentId": "322587",
                      "avgRatingString": "3.9",
                      "totalRatingsString": "694",
                      "sla": {
                        "deliveryTime": 67,
                        "lastMileTravel": 12.6,
                        "serviceability": "SERVICEABLE",
                        "slaString": "65-75 mins",
                        "lastMileTravelString": "12.6 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-08-01 01:00:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "newg.png",
                            "description": "Premium gourmet restaurant offering an elevated, high-quality food experience."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Premium gourmet restaurant offering an elevated, high-quality food experience.",
                                  "imageId": "newg.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "60% OFF",
                        "subHeader": "UPTO ₹120"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "--"
                        }
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/goila-butter-chicken-fajalganj-rk-nagar-rest742658",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "92733",
                      "name": "Silver Spoons Bakery (Kakadeo)",
                      "cloudinaryImageId": "mtfwscchjldlyixtcbn1",
                      "locality": "Kakadeo",
                      "areaName": "Kakadeo",
                      "costForTwo": "₹200 for two",
                      "cuisines": [
                        "Cakes & Pastries",
                        "Chinese",
                        "Pizzas",
                        "Snacks",
                        "Desserts"
                      ],
                      "avgRating": 4.5,
                      "veg": true,
                      "parentId": "315387",
                      "avgRatingString": "4.5",
                      "totalRatingsString": "8.6K+",
                      "sla": {
                        "deliveryTime": 57,
                        "lastMileTravel": 13,
                        "serviceability": "SERVICEABLE",
                        "slaString": "55-65 mins",
                        "lastMileTravelString": "13.0 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-07-31 23:30:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "v1695133679/badges/Pure_Veg111.png",
                            "description": "Serves only 100% vegetarian food, with no non-veg items."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Serves only 100% vegetarian food, with no non-veg items.",
                                  "imageId": "v1695133679/badges/Pure_Veg111.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "ITEMS",
                        "subHeader": "AT ₹69"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "4.1",
                          "ratingCount": "3.0K+"
                        },
                        "source": "GOOGLE",
                        "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/silver-spoons-bakery-kakadeo-kakadeo-rest92733",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "366627",
                      "name": "Vijay Ram Mishthan Bhandar(VRMB)",
                      "cloudinaryImageId": "sloxfnjnhjilw3k1vudw",
                      "locality": "H1 Block",
                      "areaName": "Kidwai Nagar Market",
                      "costForTwo": "₹300 for two",
                      "cuisines": [
                        "Desserts",
                        "Sweets",
                        "North Indian"
                      ],
                      "avgRating": 4.4,
                      "veg": true,
                      "parentId": "471305",
                      "avgRatingString": "4.4",
                      "totalRatingsString": "2.3K+",
                      "sla": {
                        "deliveryTime": 61,
                        "lastMileTravel": 12.6,
                        "serviceability": "SERVICEABLE",
                        "slaString": "60-70 mins",
                        "lastMileTravelString": "12.6 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-07-31 22:40:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "v1695133679/badges/Pure_Veg111.png",
                            "description": "Serves only 100% vegetarian food, with no non-veg items."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Serves only 100% vegetarian food, with no non-veg items.",
                                  "imageId": "v1695133679/badges/Pure_Veg111.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "ITEMS",
                        "subHeader": "AT ₹69"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "--"
                        }
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/vijay-ram-mishthan-bhandar-vrmb-h1-block-kidwai-nagar-market-rest366627",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "493633",
                      "name": "Opal Restaurant { Mvr Grand Hotel }",
                      "cloudinaryImageId": "4d233fca50502953a86298dfd28eae11",
                      "locality": "W Block",
                      "areaName": "Saket Nagar",
                      "costForTwo": "₹200 for two",
                      "cuisines": [
                        "Snacks",
                        "Chinese",
                        "American",
                        "Beverages"
                      ],
                      "avgRating": 4.2,
                      "veg": true,
                      "parentId": "454804",
                      "avgRatingString": "4.2",
                      "totalRatingsString": "103",
                      "sla": {
                        "deliveryTime": 72,
                        "lastMileTravel": 12,
                        "serviceability": "SERVICEABLE",
                        "slaString": "70-80 mins",
                        "lastMileTravelString": "12.0 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-07-31 23:00:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "newg.png",
                            "description": "Premium gourmet restaurant offering an elevated, high-quality food experience."
                          },
                          {
                            "imageId": "v1695133679/badges/Pure_Veg111.png",
                            "description": "Serves only 100% vegetarian food, with no non-veg items."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Premium gourmet restaurant offering an elevated, high-quality food experience.",
                                  "imageId": "newg.png",
                                  "theme": ""
                                }
                              },
                              {
                                "attributes": {
                                  "description": "Serves only 100% vegetarian food, with no non-veg items.",
                                  "imageId": "v1695133679/badges/Pure_Veg111.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "60% OFF",
                        "subHeader": "UPTO ₹250",
                        "discountTag": "SAVE BIG"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "--"
                        }
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/opal-restaurant-mvr-grand-hotel-w-block-saket-nagar-rest493633",
                      "type": "WEBLINK"
                    }
                  },
                  {
                    "info": {
                      "id": "70291",
                      "name": "The Imperial Cord",
                      "cloudinaryImageId": "zl6oz4wuravtbh19nar6",
                      "locality": "Navin Nagar",
                      "areaName": "Kakadeo",
                      "costForTwo": "₹200 for two",
                      "cuisines": [
                        "North Indian",
                        "Biryani",
                        "Thalis",
                        "Snacks",
                        "Chinese"
                      ],
                      "avgRating": 4.1,
                      "veg": true,
                      "parentId": "9567",
                      "avgRatingString": "4.1",
                      "totalRatingsString": "45K+",
                      "sla": {
                        "deliveryTime": 60,
                        "lastMileTravel": 12.5,
                        "serviceability": "SERVICEABLE",
                        "slaString": "55-65 mins",
                        "lastMileTravelString": "12.5 km",
                        "iconType": "ICON_TYPE_EMPTY"
                      },
                      "availability": {
                        "nextCloseTime": "2026-07-31 23:59:00",
                        "opened": true
                      },
                      "badges": {
                        "imageBadges": [
                          {
                            "imageId": "v1695133679/badges/Pure_Veg111.png",
                            "description": "Serves only 100% vegetarian food, with no non-veg items."
                          }
                        ]
                      },
                      "isOpen": true,
                      "type": "F",
                      "badgesV2": {
                        "entityBadges": {
                          "imageBased": {
                            "badgeObject": [
                              {
                                "attributes": {
                                  "description": "Serves only 100% vegetarian food, with no non-veg items.",
                                  "imageId": "v1695133679/badges/Pure_Veg111.png",
                                  "theme": ""
                                }
                              }
                            ]
                          },
                          "textBased": {

                          },
                          "textExtendedBadges": {

                          }
                        }
                      },
                      "aggregatedDiscountInfoV3": {
                        "header": "₹100 OFF",
                        "subHeader": "ABOVE ₹149",
                        "discountTag": "FLAT DEAL"
                      },
                      "differentiatedUi": {
                        "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        "differentiatedUiMediaDetails": {
                          "lottie": {

                          },
                          "video": {

                          }
                        }
                      },
                      "reviewsSummary": {

                      },
                      "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                      "restaurantOfferPresentationInfo": {

                      },
                      "externalRatings": {
                        "aggregatedRating": {
                          "rating": "--"
                        }
                      },
                      "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                    },
                    "analytics": {
                      "context": "seo-data-ecf60e44-eeea-49b2-90c3-4d81fe7eab2e"
                    },
                    "cta": {
                      "link": "https://www.swiggy.com/city/kanpur/the-imperial-cord-navin-nagar-kakadeo-rest70291",
                      "type": "WEBLINK"
                    }
                  }
                ]
                

const Body = ()=> {
    return(
        <div className="body">
            <div className="search">Search</div>
            <div className="restro-container">
                {
                    resList.map((e)=>(
                        <RestroCard key ={e.info.id} resData = {e}/>

                    ))
                }
                
            </div>
        </div>
    );
};

const AppLayout = ()=> {
    return (
        <div className="app">
            <Header/>
            <Body/>
        </div>
    )
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppLayout/>);