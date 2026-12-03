type ShippingOption = {
  id: string
  name: string
  shipping_profile_id: string
  service_zone?: { fulfillment_set?: { location?: { id: string } } }
  rules?: { attribute: string; value: string | string[] | null }[]
}

export const getShippingOptionChoices = (
  options: ShippingOption[],
  locationId: string,
  shippingProfileId: string
) =>
  options
    .filter(
      (option) =>
        option.shipping_profile_id === shippingProfileId &&
        option.service_zone?.fulfillment_set?.location?.id === locationId &&
        !option.rules?.some(
          (rule) => rule.attribute === "is_return" && rule.value === "true"
        )
    )
    .map((option) => ({ label: option.name, value: option.id }))
